import { blogs } from "@/data/blogs";
import { projects } from "@/data/projects";
import { aboutProfile, homeProfile, workExperience } from "@/data/profile";

export const evidenceLinks = [
    ...projects.map((project) => ({
        id: `project-${project.id}`,
        title: project.title,
        href: project.live || project.repo || "/projects",
        excerpt: `${project.description} Stack: ${project.tech.join(", ")}.`,
    })),
    ...blogs.map((blog) => ({
        id: blog.slug,
        title: blog.title,
        href: `/blog/${blog.slug}`,
        excerpt: blog.content.slice(0, 4500),
    })),
    { id: "home-profile", title: "Home", href: "/", excerpt: `${homeProfile.summary}\n${homeProfile.bio}` },
    {
        id: "about-profile",
        title: "About",
        href: "/about",
        excerpt: [aboutProfile.intro, ...aboutProfile.sections.map(({ title, paragraphs }) =>
            [title, ...paragraphs].join("\n"),
        )].join("\n\n"),
    },
    ...workExperience.map(({ id, role, company, dates, details }) => ({
        id: `experience-${id}`,
        title: company,
        href: "/experience",
        excerpt: [`${role} at ${company} (${dates}).`, ...details].join("\n"),
    })),
    {
        id: "hackathons",
        title: "Hackathons",
        href: "/about",
        excerpt: "Manan has won eight hackathons. See the individual project entries and résumé for specific placements and award names.",
    },
    {
        id: "openalgo",
        title: "OpenAlgo contribution",
        href: "/experience",
        excerpt: "During his internship at Sykes and Ray Equities, Manan fixed a critical issue in OpenAlgo’s Zerodha connector. The OpenAlgo maintainer publicly recognized the contribution.",
    },
    { id: "resume", title: "Résumé", href: "/resume", excerpt: "" },
];

export function pitchEvidence(id: string) {
    return evidenceLinks.find((item) => item.id === id);
}

