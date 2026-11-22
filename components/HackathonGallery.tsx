import Image from "next/image";

const hackathonPhotos = [
    {
        src: "/hackathons/mal-4.jpg",
        alt: "The MAL 4 winning team holding the first-prize cheque at the Paytm office",
        caption: "MAL 4 · 1st place",
        href: "https://jkartik.in/blog/mal4-hackathon-where-code-was-optional/",
    },
    {
        src: "/hackathons/codeforge-2026.jpg",
        alt: "The OpenQuant team receiving a trophy in front of the CodeForge display",
        caption: "CodeForge 2026 · 1st place",
        href: "https://www.linkedin.com/posts/naitiklodha_grateful-to-have-secured-1st-place-at-taqneeq-activity-7444776549075124224-U861",
    },
    {
        src: "/hackathons/recode-2026.jpg",
        alt: "The FormBar team posing with their certificates and trophy",
        caption: "ReCode 2026 · 2nd place, Full Stack",
        href: "https://www.linkedin.com/posts/adithramakrishna_recode2026-fullstack-hackathon-activity-7446599811702710272-5GH4",
    },
    {
        src: "/hackathons/100x-buildathon.jpg",
        alt: "The Adeon team posing beside the 100x Engineers banner",
        caption: "100x Buildathon 2.0 · Semifinalists",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7343184182828773378/",
    },
];

export default function HackathonGallery() {
    return (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {hackathonPhotos.map(({ src, alt, caption, href }) => (
                <figure key={src}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            sizes="(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(50vw - 2rem), 480px"
                            className="object-cover"
                        />
                    </div>
                    <figcaption className="mt-2 text-sm text-zinc-400">
                        <a href={href} className="underline underline-offset-4 hover:text-zinc-100">
                            {caption}
                        </a>
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}
