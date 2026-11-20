"use client";

import Link from "next/link";
import { Github, Instagram, Linkedin, Menu, Twitter, X } from "lucide-react";
import { useRef, useState } from "react";
import { publicProfiles } from "@/data/socials";
import Button from "./ui/Button";

const navigation = [
    { href: "/", label: "Home" },
    { href: "/experience", label: "Experience" },
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/Manan_Gandhi_Resume.pdf", label: "Résumé", target: "_blank" },
];

const socialIcons = [
    { label: "GitHub", Icon: Github },
    { label: "LinkedIn", Icon: Linkedin },
    { label: "X", Icon: Twitter },
    { label: "Instagram", Icon: Instagram },
];

function SocialLinks({ onClick }: { onClick?: () => void }) {
    return socialIcons.map(({ label, Icon }) => {
        const profile = publicProfiles.find((item) => item.label === label);
        if (!profile) return null;
        return (
            <a key={label} href={profile.href} target="_blank" rel="noopener noreferrer"
                className="social-button"
                aria-label={label} onClick={onClick}>
                <Icon className="size-4 shrink-0" aria-hidden="true" />
            </a>
        );
    });
}

export default function SiteHeader() {
    const [isOpen, setIsOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const closeMenu = () => setIsOpen(false);

    return (
        <header className="site-header-compact sticky top-0 z-20 w-full border-b border-white/8 bg-black/30 backdrop-blur-sm"
            onKeyDown={(event) => {
                if (event.key === "Escape" && isOpen) {
                    closeMenu();
                    menuButton.current?.focus();
                }
            }}>
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
                <Link href="/" onClick={closeMenu}
                    className="accent-text whitespace-nowrap text-base font-bold tracking-tight underline-offset-4 hover:underline focus-visible:underline sm:text-lg">
                    Manan Gandhi
                </Link>
                <div className="flex shrink-0 items-center gap-3 text-zinc-300">
                    <nav aria-label="Social links" className="hidden items-center gap-3 sm:flex">
                        <SocialLinks />
                    </nav>
                    <button ref={menuButton} type="button" onClick={() => setIsOpen((open) => !open)}
                        className="social-button grid size-11 place-items-center"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen} aria-controls="site-menu">
                        {isOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <nav id="site-menu" aria-label="Main menu" hidden={!isOpen}
                className="mx-auto max-h-[calc(100dvh-5rem)] max-w-6xl overflow-y-auto px-4 py-3 text-sm sm:px-6">
                <div className="mb-3 flex items-center justify-center gap-3 text-zinc-300 sm:hidden">
                    <SocialLinks onClick={closeMenu} />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-center">
                    {navigation.map(({ href, label, target }) => (
                        <Button key={href} href={href} target={target}
                            className="block min-h-11 rounded-none border border-white/60 px-3 py-2 text-zinc-300 transition-colors hover:text-zinc-100"
                            onClick={closeMenu}>
                            {label}
                        </Button>
                    ))}
                </div>
            </nav>
        </header>
    );
}
