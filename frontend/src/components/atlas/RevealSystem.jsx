import React from "react";
import { LINKS } from "./constants";
import { SectionHeader, useReveal, Stamp, Cube } from "./shared";
import { ArrowRight, Eye, Lock, Sparkles } from "lucide-react";

const HIDDEN_REVEALS = [
    { label: "Surprise Inject Theatres", tag: "ENCRYPTED" },
    { label: "Immersive AV Environments", tag: "ENCRYPTED" },
    { label: "Live Doctrine Drops", tag: "ENCRYPTED" },
    { label: "Hidden Integrations", tag: "REDACTED" },
    { label: "Closing Cinematic Reveal", tag: "REDACTED" },
    { label: "Operator Easter Eggs", tag: "ENCRYPTED" },
];

const RevealSystem = () => {
    const ref = useReveal();
    return (
        <section
            id="reveal"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="reveal-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-40" />
            <div className="absolute inset-0 atlas-scanlines opacity-50" />
            <div
                className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(161,0,255,0.22), transparent 60%)",
                    filter: "blur(80px)",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7">
                    <SectionHeader
                        index="12"
                        tag="Reveal System · Atlas Protocol"
                        title={
                            <>
                                Only <span className="text-gradient-prime">~40%</span> has
                                <br />
                                been publicly revealed.
                            </>
                        }
                        subtitle="Atlas operates on a controlled reveal system. Experiences, integrations, immersive environments, surprise scenarios, and live interactions remain intentionally concealed until on-site. Operators discover the rest by being present."
                        color="#A100FF"
                    />

                    <div className="reveal flex flex-wrap gap-3 mb-8">
                        <Stamp color="#A100FF">◆ Protocol Status · 40% PUBLIC</Stamp>
                        <Stamp color="#D4AF37">◆ 60% CLASSIFIED</Stamp>
                    </div>

                    {/* Progress bar */}
                    <div
                        className="reveal relative h-3 bg-white/5 border border-white/10 mb-3 overflow-hidden"
                        data-testid="reveal-progress"
                    >
                        <div
                            className="h-full atlas-flash"
                            style={{
                                width: "40%",
                                background:
                                    "linear-gradient(90deg,#D4AF37,#A100FF,#00D1FF)",
                            }}
                        />
                        <span className="absolute top-1/2 -translate-y-1/2 left-[40%] -translate-x-1/2 w-[2px] h-7 bg-[#FF3B30] shadow-[0_0_10px_#FF3B30]" />
                    </div>
                    <div className="reveal flex items-center justify-between mb-10 font-mono text-[10px] tracking-[0.3em] uppercase">
                        <span className="text-white/45">REVEAL · 0%</span>
                        <span className="text-[#D4AF37]">CURRENT · 40%</span>
                        <span className="text-white/45">CLASSIFIED · 100%</span>
                    </div>

                    <a
                        href={LINKS.auvreo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-atlas btn-atlas-gold w-full sm:w-auto justify-center reveal"
                        data-testid="reveal-cta-btn"
                    >
                        <Eye size={16} /> Check official site for reveals
                        <ArrowRight size={16} />
                    </a>
                    <div className="reveal mt-3 font-mono text-[10px] tracking-[0.3em] uppercase text-white/45 break-all">
                        ◆ auvreoglobal.com
                    </div>
                </div>

                {/* CLASSIFIED PANEL */}
                <div className="lg:col-span-5 reveal">
                    <div
                        className="holo-card holo-card-purple p-6 md:p-7 relative overflow-hidden"
                        data-testid="reveal-classified-panel"
                    >
                        <div className="relative z-[1] flex items-center justify-between mb-5">
                            <Stamp color="#A100FF">◆ Atlas · Classified Manifest</Stamp>
                            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#FF3B30] atlas-blink">
                                ⚠ ENCRYPTED
                            </span>
                        </div>
                        <div className="relative z-[1] font-display text-xl md:text-2xl font-extrabold leading-tight">
                            Multiple experience tracks reserved for live reveal.
                        </div>
                        <ul className="relative z-[1] mt-5 space-y-3">
                            {HIDDEN_REVEALS.map((r) => (
                                <li
                                    key={r.label}
                                    className="flex items-center justify-between border border-white/10 bg-black/40 px-3 py-2.5 hover:border-[#A100FF]/50 transition"
                                    data-testid={`reveal-item-${r.label.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                    <span className="flex items-center gap-3 text-white/65 text-sm">
                                        <Lock size={14} className="text-[#A100FF]" />
                                        <span className="blur-[1.5px] hover:blur-none transition">
                                            {r.label}
                                        </span>
                                    </span>
                                    <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#FF3B30]">
                                        {r.tag}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="relative z-[1] mt-5 font-mono text-[10px] tracking-[0.3em] uppercase text-white/45 flex items-center gap-2">
                            <Sparkles size={12} className="text-[#D4AF37]" />
                            Atlas reveals more only on-site
                        </div>
                        <div className="absolute -bottom-6 -right-6 opacity-50 hidden md:block">
                            <Cube size={70} tint="purple" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RevealSystem;
