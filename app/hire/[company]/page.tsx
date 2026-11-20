import { Suspense } from "react";
import ShareHirePage from "./ShareHirePage";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { companySlug, getHirePitch, pitchEvidence, type HirePitchResult } from "@/app/api/hire/[company]/service";
import { normalizeRole } from "@/app/api/hire/[company]/company";

export const dynamic = "force-dynamic";
export const maxDuration = 75;

export default async function HirePage({ params, searchParams }: {
    params: Promise<{ company: string }>;
    searchParams: Promise<{ role?: string | string[] }>;
}) {
    const [{ company }, { role: roleParam }] = await Promise.all([params, searchParams]);
    const slug = companySlug(company);
    if (!slug) notFound();

    const role = normalizeRole(roleParam);
    const result = await getHirePitch(slug, role);

    if (result.status === "miss") {
        return (
            <Suspense fallback={<HireLoading />}>
                <GenerateHirePitch slug={slug} role={role} generate={result.generate} />
            </Suspense>
        );
    }

    return <HirePitch slug={slug} role={role} result={result} />;
}

function HireFooter({ company }: { company?: string }) {
    return (
        <footer className="mt-10 border-t border-zinc-800 pt-6">
            <nav aria-label="More about Manan" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                {[
                    { href: "/resume", label: "View résumé" },
                    { href: "/projects", label: "Projects" },
                    { href: "/blog", label: "Writing" },
                ].map(({ href, label }) => (
                    <Link key={href} href={href} className="text-blue-400 hover:underline">
                        {label}
                    </Link>
                ))}
            </nav>
            {company && <ShareHirePage company={company} />}
        </footer>
    );
}

function HireLoading() {
    return (
        <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                Preparing your hiring page
            </h1>
            <p role="status" className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
                I’m pulling together examples of my work for your team. My résumé is available below while you wait.
            </p>
            <HireFooter />
        </div>
    );
}

async function GenerateHirePitch({ slug, role, generate }: {
    slug: string;
    role: string;
    generate: () => Promise<HirePitchResult>;
}) {
    return <HirePitch slug={slug} role={role} result={await generate()} />;
}

const sentenceSegmenter = new Intl.Segmenter("en", { granularity: "sentence" });

function shortSentence(text: string, maxLength: number) {
    const first = sentenceSegmenter.segment(text.trim())[Symbol.iterator]().next().value?.segment.trim();
    return first && first.length <= maxLength ? first : "";
}

function HirePitch({ slug, role, result }: { slug: string; role: string; result: HirePitchResult }) {
    if (result.status !== "ready") {
        const message = {
            unresolved: "I couldn’t find a clear match for that company. Try its website domain in the URL.",
            busy: "This page is still being put together. Try again shortly.",
            unavailable: "This page is temporarily unavailable. My résumé and work are linked below.",
        }[result.status];
        return (
            <>
                <h1 className="text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
                    {result.status === "busy" ? "Your hiring page is being prepared"
                        : result.status === "unresolved" ? "Which company did you mean?"
                        : "Unable to load this hiring page"}
                </h1>
                <p role="status" className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{message}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                    {result.status !== "unresolved" && (
                        <form action={`/hire/${slug}`}>
                            {role && <input type="hidden" name="role" value={role} />}
                            <Button type="submit">Try again</Button>
                        </form>
                    )}
                    <Button href={`/contact?${new URLSearchParams({ subject: `Hiring from ${slug.replace(/-/g, " ")}` })}`}>
                        Get in touch
                    </Button>
                </div>
                <HireFooter />
            </>
        );
    }

    const { pitch } = result;
    const contactHref = `/contact?${new URLSearchParams({ subject: `Hiring from ${pitch.company}` })}`;
    const work = [
        ...projects.map((project) => ({
            id: `project-${project.id}`,
            title: project.title,
            href: project.live || project.repo || "/projects",
            description: project.description,
        })),
        ...blogs.map((post) => ({
            id: post.slug,
            title: post.title,
            href: `/blog/${post.slug}`,
            description: post.description,
        })),
    ];
    const citedIds = [...new Set(pitch.points.map(({ evidenceId }) => evidenceId))];
    const relatedWork = citedIds.flatMap((id) => work.filter((item) => item.id === id));
    const selectedWork = (relatedWork.length ? relatedWork : work.filter(({ id }) =>
        ["project-intelliannounce", "project-fluxgate", blogs[0]?.slug].includes(id),
    )).slice(0, 3);

    const intro = pitch.intro.trim();
    const opening = shortSentence(intro, 220);
    const openingLead = opening.replace(/^I (?:can|could) help(?: your team| you)?\b/i, "I can help");
    const shortOpening = openingLead.length <= 90 ? openingLead : openingLead.split(/ (?:by|to) /, 1)[0];
    const leadTitle = pitch.points[0].title;
    const savedHeadline = pitch.headline?.match(/^I (?:can|could) help\b/i)
        ? pitch.headline.replace(/^I could help/i, "I can help")
        : "";
    const useOpening = !savedHeadline && shortOpening.length <= 90 && /^I can help\s+\S/i.test(shortOpening);
    const headline = savedHeadline || (useOpening
        ? shortOpening
        : `I can help with ${leadTitle.charAt(0).toLowerCase()}${leadTitle.slice(1)}`);
    const detailIntro = useOpening && shortOpening === openingLead ? intro.slice(opening.length).trim() : intro;
    const usedMetrics = new Set<string>();
    const highlights = pitch.points.slice(0, 3).map((point) => {
        const metric = pitch.metrics?.find(({ evidenceId }) =>
            evidenceId === point.evidenceId && !usedMetrics.has(evidenceId),
        );
        if (point.proof) return point.proof;
        if (metric) {
            usedMetrics.add(metric.evidenceId);
            return `${metric.value} ${metric.label}`;
        }
        return shortSentence(point.text, 100) || point.title;
    });

    return (
        <>
            <header className="border-b border-zinc-800 pb-7 sm:pb-9">
                <div className="min-w-0">
                    <h1 className="wrap-anywhere text-2xl font-bold leading-tight tracking-tight text-zinc-50 sm:text-4xl lg:text-5xl">
                        <span className="accent-text">{pitch.company}</span>, {headline.replace(/\.$/, "")}
                    </h1>
                    {role && <p className="mt-3 wrap-anywhere text-sm text-zinc-400">{role}</p>}
                    <p className="mt-4 wrap-anywhere text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {pitch.bio ?? "I’m Manan Gandhi, a computer engineering student at NMIMS MPSTME. I build software and contribute to open-source projects."}
                    </p>
                    <ul aria-label="Key points" className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-200 marker:text-zinc-500 sm:text-base">
                        {highlights.map((highlight, index) => (
                            <li key={index} className="wrap-anywhere">
                                <a href={`#hire-point-${index + 1}`} className="text-blue-400 hover:underline focus-visible:underline">{highlight}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                        <Button href={contactHref}>Get in touch</Button>
                        <Button href="/resume">View résumé</Button>
                    </div>
                </div>
            </header>

            <section className="mt-9" aria-labelledby="hire-fit">
                <h2 id="hire-fit" className="wrap-anywhere text-2xl font-bold tracking-tight text-zinc-100">How I could help</h2>
                {detailIntro && <p className="mt-3 wrap-anywhere text-base leading-7 text-zinc-300">{detailIntro}</p>}
                <div className="mt-5 space-y-7">
                    {pitch.points.map((point, index) => {
                        const evidence = pitchEvidence(point.evidenceId)
                            ?? pitch.profileEvidence?.find(({ id }) => id === point.evidenceId);
                        return (
                            <article id={`hire-point-${index + 1}`} key={`${point.evidenceId}-${index}`} className="scroll-mt-24">
                                <h3 className="wrap-anywhere text-base font-semibold text-zinc-100">{point.title}</h3>
                                <p className="mt-2 wrap-anywhere text-base leading-7 text-zinc-300">{point.text}</p>
                                {evidence && (
                                    <a href={evidence.href} className="mt-2 inline-flex items-center gap-1 text-xs text-blue-400 hover:underline">
                                        {evidence.title} <ArrowUpRight size={13} aria-hidden />
                                    </a>
                                )}
                            </article>
                        );
                    })}
                </div>
            </section>

            <section id="hire-work" className="mt-9 border-t border-zinc-800 pt-7" aria-labelledby="hire-projects">
                <h2 id="hire-projects" className="text-2xl font-bold tracking-tight text-zinc-100">Selected work</h2>
                <ul className="mt-3 divide-y divide-zinc-800">
                    {selectedWork.map(({ id, title, href, description }) => (
                        <li key={id} className="py-4">
                            <a href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-400 hover:underline">
                                {title} <ArrowUpRight size={14} className="shrink-0" aria-hidden />
                            </a>
                            <p className="mt-1 text-base leading-7 text-zinc-400">{description}</p>
                        </li>
                    ))}
                </ul>
            </section>
            <HireFooter company={pitch.company} />
        </>
    );
}
