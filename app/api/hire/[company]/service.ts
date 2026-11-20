import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { employerDomain } from "./company";
import { researchEmployer, writeHirePitch, type SavedPitch } from "./generation";
import { redis } from "./redis";

export { companySlug } from "./company";
export { pitchEvidence } from "./evidence";

export type HirePitchResult =
    | { status: "ready"; pitch: SavedPitch }
    | { status: "unresolved" | "busy" | "unavailable" };

const pitchKey = (domain: string, version: string) => `hire:v1:pitch:domain:${domain}:${version}`;
const aliasKey = (input: string) => `hire:v1:employer:${input}`;
const unresolvedKey = (input: string) => `hire:v1:unresolved:${input}`;
const wait = () => new Promise((resolve) => setTimeout(resolve, 1500));

async function readCache(input: string, version: string): Promise<HirePitchResult | null> {
    const directDomain = employerDomain(input);
    const [alias, unresolved, direct] = await redis<[string | null, string | null, string | null]>(
        "MGET", aliasKey(input), unresolvedKey(input), pitchKey(input, version),
    );
    if (unresolved && !alias && !direct) return { status: "unresolved" };

    const domain = alias ?? directDomain;
    const saved = domain && domain !== input
        ? await redis<string | null>("GET", pitchKey(domain, version))
        : direct;
    return saved ? { status: "ready", pitch: JSON.parse(saved) } : null;
}

function unavailable(input: string, error: unknown): HirePitchResult {
    console.error(`Hire pitch unavailable [${input}]:`, error instanceof Error ? error.message : "Unknown error");
    return { status: "unavailable" };
}

export async function getHirePitch(input: string, role = ""): Promise<
    HirePitchResult | { status: "miss"; generate: () => Promise<HirePitchResult> }
> {
    try {
        const resume = await readFile(join(process.cwd(), "public/Manan_Gandhi_Resume.pdf"));
        const resumeVersion = createHash("sha256").update(resume).digest("hex").slice(0, 16);
        const roleVersion = role ? createHash("sha256").update(role.toLowerCase()).digest("hex").slice(0, 16) : "";
        const version = roleVersion ? `${resumeVersion}:role:${roleVersion}` : resumeVersion;
        const cached = await readCache(input, version);
        return cached ?? { status: "miss", generate: () => generateAndSave(input, resume, version, role) };
    } catch (error) {
        return unavailable(input, error);
    }
}

const claimResearch = `
if redis.call('EXISTS', KEYS[1]) == 1 then return 0 end
if tonumber(redis.call('GET', KEYS[2]) or '0') >= tonumber(ARGV[1]) then return -1 end
if redis.call('INCR', KEYS[2]) == 1 then redis.call('EXPIRE', KEYS[2], 86400) end
redis.call('SET', KEYS[1], ARGV[2], 'EX', 90)
return 1
`;

async function releaseLease(key: string, token: string) {
    await redis("EVAL", "if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end", 1, key, token)
        .catch(() => undefined);
}

async function waitForPitch(input: string, version: string): Promise<HirePitchResult> {
    for (let attempt = 0; attempt < 8; attempt++) {
        const cached = await readCache(input, version);
        if (cached) return cached;
        await wait();
    }
    return (await readCache(input, version)) ?? { status: "busy" };
}

async function generateAndSave(
    input: string, resume: Buffer, version: string, role: string,
): Promise<HirePitchResult> {
    const researchLease = `hire:v1:lease:research:${input}:${version}`;
    const token = crypto.randomUUID();
    try {
        if (!process.env.GEMINI_API_KEY) throw new Error("Missing Gemini configuration");
        const budget = `hire:v1:budget:${new Date().toISOString().slice(0, 10)}`;
        const configuredLimit = Number(process.env.HIRE_DAILY_LIMIT ?? 30);
        const limit = Number.isSafeInteger(configuredLimit) && configuredLimit > 0 ? configuredLimit : 30;
        const claimed = await redis<number>("EVAL", claimResearch, 2, researchLease, budget, limit, token);
        if (claimed === -1) {
            console.warn(`Hire pitch unavailable [${input}]: daily generation limit reached (${limit} attempts per UTC day)`);
            return { status: "unavailable" };
        }
        if (claimed === 0) return await waitForPitch(input, version);

        try {
            const cached = await readCache(input, version);
            if (cached) return cached;
            const alias = await redis<string | null>("GET", aliasKey(input));
            const research = await researchEmployer(alias ?? input, role);
            if (!research) {
                await redis("SET", unresolvedKey(input), "1", "EX", 900);
                return { status: "unresolved" };
            }

            // The company domain is shared across aliases and roles. The pitch still varies by role.
            if (input !== research.domain) await redis("SET", aliasKey(input), research.domain);
            return await writeAndSave(research, resume, version, role, token);
        } finally {
            await releaseLease(researchLease, token);
        }
    } catch (error) {
        return unavailable(input, error);
    }
}

async function writeAndSave(
    research: NonNullable<Awaited<ReturnType<typeof researchEmployer>>>,
    resume: Buffer,
    version: string,
    role: string,
    token: string,
): Promise<HirePitchResult> {
    const key = pitchKey(research.domain, version);
    const lease = `hire:v1:lease:write:${research.domain}:${version}`;
    const saved = await redis<string | null>("GET", key);
    if (saved) return { status: "ready", pitch: JSON.parse(saved) };

    const claimed = await redis<string | null>("SET", lease, token, "NX", "EX", 90);
    if (!claimed) return waitForPitch(research.domain, version);

    try {
        // Another writer may have finished between the first read and acquiring the lease.
        const existing = await redis<string | null>("GET", key);
        if (existing) return { status: "ready", pitch: JSON.parse(existing) };

        const pitch = await writeHirePitch(research, resume, role);
        await redis("SET", key, JSON.stringify(pitch));
        return { status: "ready", pitch };
    } finally {
        await releaseLease(lease, token);
    }
}
