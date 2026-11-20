import type { NextRequest } from "next/server";
import { companySlug, getHirePitch } from "./service";
import { normalizeRole } from "./company";

export const maxDuration = 75;

export async function GET(request: NextRequest, { params }: {
    params: Promise<{ company: string }>;
}) {
    const headers = { "Cache-Control": "no-store" };
    const slug = companySlug((await params).company);
    if (!slug) return Response.json({ status: "unresolved" }, { status: 404, headers });

    const [roleParam, ...duplicates] = request.nextUrl.searchParams.getAll("role");
    const role = normalizeRole(duplicates.length ? undefined : roleParam);
    const lookup = await getHirePitch(slug, role);
    const result = lookup.status === "miss" ? await lookup.generate() : lookup;
    const status = { ready: 200, unresolved: 404, busy: 202, unavailable: 503 }[result.status];

    return Response.json(result, { status, headers });
}
