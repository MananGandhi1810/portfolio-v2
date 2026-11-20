import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
    title: "Work with Manan Gandhi",
    robots: { index: false, follow: true },
};

export default function HireLayout({ children }: { children: ReactNode }) {
    return (
        <main className="mx-auto mt-6 mb-12 max-w-5xl px-6 sm:mt-10 sm:mb-20">
            {children}
        </main>
    );
}
