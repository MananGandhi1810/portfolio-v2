"use client";

import { useState } from "react";

export default function ShareHirePage({ company }: { company: string }) {
    const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

    async function sharePage() {
        const url = window.location.href;
        setStatus("idle");

        if (navigator.share) {
            try {
                await navigator.share({ title: "Work with Manan Gandhi", url });
                return;
            } catch (error) {
                if (error instanceof DOMException && error.name === "AbortError") return;
            }
        }

        try {
            await navigator.clipboard.writeText(url);
            setStatus("copied");
        } catch {
            setStatus("manual");
        }
    }

    return (
        <div className="mt-4 text-sm">
            <button type="button" onClick={sharePage}
                className="min-h-9 max-w-full wrap-anywhere text-left text-blue-400 hover:underline focus-visible:underline">
                Know someone at {company}? Share this page.
            </button>
            <p role="status" className="text-xs text-zinc-400">
                {status === "copied" && "Link copied."}
                {status === "manual" && "Copy the link from your address bar to share this page."}
            </p>
        </div>
    );
}
