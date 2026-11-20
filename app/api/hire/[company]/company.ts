import { parse } from "tldts";

export function employerDomain(input: string) {
    if (input.length > 253 || !/^[a-z0-9]+(?:[.-][a-z0-9]+)+$/i.test(input)) return null;

    const domain = parse(input, { allowPrivateDomains: true });
    return domain.isIcann || domain.isPrivate ? domain.domain : null;
}

export function companySlug(input: string) {
    const slug = input.toLowerCase().trim().replace(/\s+/g, "-");
    if (slug.includes(".")) return employerDomain(slug);
    return slug.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
}

export function normalizeRole(value: string | string[] | null | undefined) {
    return typeof value === "string"
        ? value.normalize("NFC").replace(/\s+/g, " ").trim().slice(0, 100).trimEnd()
        : "";
}
