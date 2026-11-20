import { aboutProfile } from "@/data/profile";
import { publicProfiles } from "@/data/socials";
import SocialsCard, { type SocialLink } from "@/components/SocialsCard";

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
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
                    About
                </h1>
            </div>
            <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {aboutProfile.intro}
            </p>
            {aboutProfile.sections.map(({ title, paragraphs }) => (
                <section key={title} className="mt-8">
                    <h2 className="text-xl font-semibold tracking-tight text-zinc-100">{title}</h2>
                    {paragraphs.map((paragraph) => (
                        <p key={paragraph} className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                            {paragraph}
                        </p>
                    ))}
                </section>
            ))}
            <div className="mt-8 grid grid-cols-1 gap-2 text-sm text-zinc-400 sm:grid-cols-2">
                {socials.map((social) => (
                    <SocialsCard key={social.label} social={social} />
                ))}
            </div>
        </main>
    );
}
