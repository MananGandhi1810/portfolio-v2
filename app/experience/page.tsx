import { workExperience } from "@/data/profile";

export default function ExperiencePage() {
    return (
        <main className="mx-auto my-12 max-w-5xl px-6">
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
                    Experience
                </h1>
            </div>

            <div className="mt-8 relative">
                <div className="absolute left-1.25 top-2.5 bottom-0 w-px bg-zinc-800" />

                <div className="space-y-10">
                    {workExperience.map(({ id, role, company, dates, details }, index) => (
                        <div key={id} className="group relative pl-8">
                            <div className={`absolute left-0 top-1.5 h-2.75 w-2.75 rounded-full border-2 transition-colors z-10 ${
                                index === 0
                                    ? "border-blue-500 bg-blue-500/20 group-hover:border-blue-400 group-hover:bg-blue-400/40 shadow-[0_0_8px_rgba(59,130,246,0.3)]"
                                    : "border-zinc-600 bg-black group-hover:border-blue-400 group-hover:bg-blue-900/30"
                            }`} />
                            <h2 className="text-xl font-semibold text-zinc-100 leading-tight group-hover:text-blue-400 transition-colors">
                                {role}
                            </h2>
                            <h3 className="text-lg text-zinc-400 mt-1">{company}</h3>
                            <p className="mt-2 text-sm text-zinc-500 font-mono">{dates}</p>
                            {details.length > 0 && (
                                <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
                                    {details.join("\n")}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
