import Image from "next/image";
import HackathonGallery from "@/components/HackathonGallery";
import { aboutProfile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publicProfiles } from "@/data/socials";
import SocialsCard, { type SocialLink } from "@/components/SocialsCard";

const certificationTitle = "NISM Series VIII – Equity Derivatives Certification";
const projectNamesById: Record<string, string> = {
    intelliannounce: "IntelliAnnounce",
    "leetcode-clone": "Online IDE",
    openquant: "OpenQuant",
    fluxgate: "FluxGate",
    formbar: "FormBar",
    "mpstme-ontrack": "MPSTME OnTrack",
    "mpstme-pics": "MPSTME.pics",
    "cloudflare-ai-dart": "cloudflare_ai",
    dockersensei: "DockerSensei",
};
const projectLinks = new Map(
    projects.flatMap(({ id, live, repo }) => {
        const name = projectNamesById[id];
        const href = live ?? repo;
        return name && href ? [[name, href] as const] : [];
    }),
);
const projectScreenshots = [
    { title: "Online IDE", file: "online-ide", alt: "Coding problem, editor, and test output in Online IDE" },
    { title: "OpenQuant", file: "openquant", alt: "OpenQuant dashboard with NIFTY options charts and market data" },
    { title: "FormBar", file: "formbar", alt: "FormBar editor showing a feedback form and its field settings" },
    { title: "MPSTME OnTrack", file: "ontrack", alt: "Three OnTrack app screens showing a timetable, schedule, and schedule editor" },
];
const highlightedPhrases = [
    "NMIMS MPSTME",
    "backend systems, data pipelines, and developer tools",
    "IkiQuant Technologies",
    "15× across all strategies",
    "3×",
    "Sykes and Ray Equities",
    "OpenAlgo",
    "90%",
    certificationTitle,
    ...projectLinks.keys(),
    "More than 200 people",
    "second at ACM MPSTME ReCode 2026",
    "Save Birds",
    "more than 30 bird rescue cases per day",
    "more than 1,500 combined downloads",
    "contributed a fix",
    "Unstop",
    "Matiks",
    "Chess.com",
    "IICPC",
    "DD Robocon",
    "won eight hackathons",
    "MAL 4",
    "CodeForge 2026",
    "ReCode 2026",
    "100x Buildathon 2.0",
    "ICPC Amritapuri Regional Contest",
];
const highlights = new Set(highlightedPhrases);
const escapedPhrases = highlightedPhrases.map((phrase) =>
    phrase === "OpenAlgo" ? "OpenAlgo(?=, I found)" : phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
);
const highlightPattern = new RegExp(`(${escapedPhrases.join("|")})`, "g");
const entranceStaggerMs = 80;
const roboconPost = "https://www.linkedin.com/feed/update/urn:li:activity:7273405336965795840/";
const roboconPhotos = [
    {
        file: "dd-robocon-2024-robots.jpg",
        alt: "Technotix members with both competition robots at DD Robocon 2024",
        caption: "Technotix and its robots",
    },
    {
        file: "dd-robocon-2024-team.jpg",
        alt: "The Technotix team gathered on the DD Robocon competition floor",
        caption: "DD Robocon 2024 nationals, New Delhi",
    },
];

function highlightProfileText(text: string) {
    return text.split(highlightPattern).map((part, index) => {
        if (!highlights.has(part)) return part;

        const projectHref = projectLinks.get(part);
        if (projectHref) {
            return (
                <a key={index} href={projectHref} className="accent-text font-semibold underline underline-offset-4">
                    {part}
                </a>
            );
        }

        return (
            <strong
                key={index}
                className="accent-text font-semibold"
            >
                {part}
            </strong>
        );
    });
}

export default function AboutPage() {
    const socials: SocialLink[] = [
        ...publicProfiles,
        {
            label: "Email",
            value: "hello@manan.cloud",
            href: "mailto:hello@manan.cloud",
        },
    ];

    return (
        <main className="mx-auto my-12 max-w-5xl px-6">
            <div className="mb-8 fade-in-up motion-reduce:animate-none">
                <h1 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
                    About
                </h1>
            </div>
            <p
                className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed fade-in-up-delayed motion-reduce:animate-none"
                style={{ animationDelay: `${entranceStaggerMs}ms` }}
            >
                {highlightProfileText(aboutProfile.intro)}
            </p>
            {aboutProfile.sections.map(({ title, paragraphs }, index) => (
                <section
                    key={title}
                    className="mt-8 fade-in-up-delayed motion-reduce:animate-none"
                    style={{ animationDelay: `${(index + 2) * entranceStaggerMs}ms` }}
                >
                    <h2 className="text-xl font-semibold tracking-tight text-zinc-100">{title}</h2>
                    {paragraphs.map((paragraph) => (
                        <p key={paragraph} className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                            {highlightProfileText(paragraph)}
                        </p>
                    ))}
                    {title === "Hackathons" && <HackathonGallery />}
                    {title === "Robotics" && (
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            {roboconPhotos.map(({ file, alt, caption }) => (
                                <figure key={file}>
                                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                                        <Image
                                            src={`/robocon/${file}`}
                                            alt={alt}
                                            fill
                                            sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(50vw - 2rem), 480px"
                                            className="object-contain"
                                        />
                                    </div>
                                    <figcaption className="mt-2 text-sm text-zinc-400">
                                        <a href={roboconPost} className="underline underline-offset-4 hover:text-zinc-100">
                                            {caption}
                                        </a>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    )}
                    {title === "Things I've built" && (
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            {projectScreenshots.map(({ title, file, alt }) => (
                                <a key={file} href={projectLinks.get(title)} className="group focus-accent">
                                    <div className="relative aspect-video overflow-hidden bg-zinc-900 ring-1 ring-white/10">
                                        <Image
                                            src={`/about-projects/${file}.webp`}
                                            alt={alt}
                                            fill
                                            sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(50vw - 2rem), 480px"
                                            className="object-contain"
                                        />
                                    </div>
                                    <span className="mt-2 block text-sm text-zinc-400 underline underline-offset-4 group-hover:text-zinc-100">
                                        {title}
                                    </span>
                                </a>
                            ))}
                        </div>
                    )}
                </section>
            ))}
            <div
                className="mt-8 grid grid-cols-1 gap-2 text-sm text-zinc-400 sm:grid-cols-2 fade-in-up-delayed motion-reduce:animate-none"
                style={{ animationDelay: `${(aboutProfile.sections.length + 2) * entranceStaggerMs}ms` }}
            >
                {socials.map((social) => (
                    <SocialsCard key={social.label} social={social} />
                ))}
            </div>
        </main>
    );
}
