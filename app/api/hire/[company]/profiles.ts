import { publicProfiles } from "@/data/socials";

export const profileContext = publicProfiles.map(({ label, href }) => ({
    id: `social-${label.toLowerCase()}`,
    title: label,
    href,
}));

export type ProfileEvidence = { id: string; title: string; href: string; excerpt: string };

function isProfileUrl(href: string, profileHref: string) {
    try {
        const url = new URL(href);
        const profile = new URL(profileHref);
        if (url.protocol !== "https:" || url.username || url.password ||
            url.host.toLowerCase().replace(/^www\./, "") !== profile.host.replace(/^www\./, "")) {
            return false;
        }

        const path = url.pathname.toLowerCase().replace(/\/$/, "");
        const profilePath = profile.pathname.toLowerCase();
        if (path === profilePath || path.startsWith(`${profilePath}/`)) return true;
        if (profile.hostname === "linkedin.com") {
            return path.startsWith(`/posts/${profilePath.split("/").at(-1)}_`);
        }
        return false;
    } catch {
        return false;
    }
}

export function readProfileEvidence(text: string, groundedSegments: string[]): ProfileEvidence[] {
    const evidence = new Map<string, ProfileEvidence>();
    for (const line of text.split("\n")) {
        const value = line.match(/^Profile evidence:[ \t]*(.+)$/i)?.[1];
        if (!value || !groundedSegments.some((segment) => segment.includes(value) || value.includes(segment))) continue;
        try {
            const candidate = JSON.parse(value);
            if (typeof candidate?.url !== "string" || typeof candidate?.fact !== "string") continue;
            const profile = profileContext.find(({ id, href }) => id === candidate.id && isProfileUrl(candidate.url, href));
            const excerpt = candidate.fact.trim();
            if (!profile || !excerpt || excerpt.length > 300 || evidence.has(profile.id)) continue;

            evidence.set(profile.id, { ...profile, href: candidate.url, excerpt });
        } catch {
            // Optional evidence can be omitted if the search response is malformed.
        }
    }
    return [...evidence.values()].slice(0, 2);
}
