import React from "react";
import { ECOSYSTEM_HIGHLIGHTS } from "./constants";
import { SectionHeader, useReveal, Stamp } from "./shared";
import {
    Building2,
    GraduationCap,
    Cpu,
    Globe2,
    Sparkles,
    ScrollText,
    ArrowUpRight,
} from "lucide-react";

const ICONS = {
    "IIT Delhi × AIESEC Ecosystem": GraduationCap,
    "Delhi University Network": Building2,
    "Dhanvantari Tech Pavilion": Sparkles,
    "International Volunteer Wing": Globe2,
    "Immersive Technology Showcase": Cpu,
    "Atlas Doctrine Board": ScrollText,
};

const EcosystemHighlights = () => {
    const ref = useReveal();
    return (
        <section
            id="ecosystem"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="ecosystem-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-25" />
            <div
                className="absolute top-1/3 left-0 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(161,0,255,0.16), transparent 60%)",
                    filter: "blur(80px)",
                }}
            />
            <div
                className="absolute bottom-0 right-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,209,255,0.12), transparent 60%)",
                    filter: "blur(70px)",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader
                    index="11"
                    tag="Ecosystem · Institutional Network"
                    title={
                        <>
                            Built across an
                            <br />
                            <span className="text-gradient-prime">
                                allied operating ecosystem.
                            </span>
                        </>
                    }
                    subtitle="Atlas Union Summit is engineered alongside leading academic institutions, allied volunteer networks, and immersive technology partners. Every collaboration is verified — no inflated claims."
                    color="#A100FF"
                />

                <div className="reveal mb-6 flex items-center justify-between flex-wrap gap-3">
                    <Stamp color="#A100FF">◆ Allied Ecosystem · Verified Status</Stamp>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                        Confirmed · Active · Discussions
                    </div>
                </div>

                <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {ECOSYSTEM_HIGHLIGHTS.map((h) => {
                        const Ic = ICONS[h.title] || Sparkles;
                        const statusColor =
                            h.status === "CONFIRMED"
                                ? "#00D1FF"
                                : h.status === "DISCUSSIONS"
                                  ? "#D4AF37"
                                  : h.status === "LIVE" || h.status === "ACTIVE" || h.status === "OPERATIONAL"
                                    ? "#A100FF"
                                    : "#FF3B30";
                        return (
                            <div
                                key={h.title}
                                className="holo-card p-6 md:p-7 relative overflow-hidden group"
                                data-testid={`ecosystem-${h.title.toLowerCase().replace(/\s+|[×]/g, "-")}`}
                                style={{ minHeight: 240 }}
                            >
                                <div className="relative z-[1] flex items-start justify-between mb-4">
                                    <div
                                        className="w-11 h-11 grid place-items-center border bg-black/30 backdrop-blur"
                                        style={{ color: h.c, borderColor: h.c }}
                                    >
                                        <Ic size={20} />
                                    </div>
                                    <span
                                        className="font-mono text-[10px] tracking-[0.3em] uppercase px-2 py-1 border bg-black/40 inline-flex items-center gap-2"
                                        style={{ color: statusColor, borderColor: statusColor }}
                                    >
                                        <span
                                            className="w-1.5 h-1.5 rounded-full atlas-blink"
                                            style={{ background: statusColor }}
                                        />
                                        {h.status}
                                    </span>
                                </div>
                                <div className="relative z-[1] font-display text-lg md:text-xl font-extrabold tracking-tight leading-tight text-white">
                                    {h.title}
                                </div>
                                <div className="relative z-[1] font-mono text-[10px] tracking-[0.25em] uppercase text-white/45 mt-1">
                                    {h.sub}
                                </div>
                                <p className="relative z-[1] text-white/60 text-[13px] mt-3 leading-relaxed">
                                    {h.desc}
                                </p>
                                <ArrowUpRight
                                    size={18}
                                    className="absolute z-[1] bottom-5 right-5 text-white/25 group-hover:text-white transition group-hover:rotate-12"
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default EcosystemHighlights;
