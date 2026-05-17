import React from "react";
import { PARTNERS } from "./constants";
import { SectionHeader, useReveal, MarqueeStrip, Stamp } from "./shared";
import { Globe2 } from "lucide-react";

const TINT_BY_STATUS = {
    CONFIRMED: "#00D1FF",
    ACTIVE: "#D4AF37",
    DISCUSSIONS: "#A100FF",
};

const Partners = () => {
    const ref = useReveal();
    return (
        <section
            id="partners"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 overflow-hidden"
            data-testid="partners-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-25" />

            <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
                <SectionHeader
                    index="13"
                    tag="Partners · Allied Force"
                    title={
                        <>
                            Built with active collaborators and ecosystem partners.
                        </>
                    }
                    subtitle="Confirmed institutional partners. Active service partners. Active discussions with academic boards. No inflated marketing — every status here is verified."
                    color="#A100FF"
                    align="left"
                />

                <div className="reveal mb-6 flex items-center justify-between flex-wrap gap-3">
                    <Stamp color="#A100FF">◆ Partner Manifest · 06 Allied</Stamp>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                        Confirmed · Active · Discussions
                    </div>
                </div>

                <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                    {PARTNERS.map((p) => {
                        const c = TINT_BY_STATUS[p.status] || "#D4AF37";
                        return (
                            <div
                                key={p.name}
                                className="holo-card p-6 md:p-7 min-h-[180px] relative overflow-hidden group"
                                data-testid={`partner-card-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                            >
                                <div className="relative z-[1] flex items-start justify-between mb-3">
                                    <span
                                        className="font-mono text-[10px] tracking-[0.3em] uppercase"
                                        style={{ color: c }}
                                    >
                                        ◆ {p.role}
                                    </span>
                                    <span
                                        className="font-mono text-[9px] tracking-[0.3em] uppercase px-2 py-1 border bg-black/30 inline-flex items-center gap-2"
                                        style={{ color: c, borderColor: c }}
                                    >
                                        <span
                                            className="w-1.5 h-1.5 rounded-full atlas-blink"
                                            style={{ background: c }}
                                        />
                                        {p.status}
                                    </span>
                                </div>
                                <div className="relative z-[1] font-display text-2xl md:text-3xl font-extrabold text-white leading-tight">
                                    {p.name}
                                </div>
                                <div className="relative z-[1] mt-6 flex items-center justify-between font-mono text-[10px] tracking-[0.3em] uppercase text-white/40">
                                    <span>Allied · 2026</span>
                                    <span style={{ color: c }}>▣</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="reveal mt-10 holo-card holo-card-gold rounded-xl p-6 md:p-8 flex flex-wrap items-center gap-4 justify-between">
                    <div className="relative z-[1]">
                        <div className="font-mono text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase">
                            ◆ Tier Negotiation · LIVE
                        </div>
                        <div className="font-display text-xl md:text-2xl font-extrabold mt-1.5">
                            Global Energy Experience Partner · Discussions Active
                        </div>
                    </div>
                    <div className="relative z-[1] flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-white/45">
                        <Globe2 size={16} className="text-[#D4AF37]" />
                        Active across 4 markets
                    </div>
                </div>
            </div>

            <div className="mt-16 relative z-10">
                <MarqueeStrip
                    speed={50}
                    color="#A100FF"
                    items={[
                        "CONFIRMED · AIESEC",
                        "CONFIRMED · IIT DELHI",
                        "ACTIVE · THINKEDGES",
                        "ACTIVE · GO VEGGIES CAFÉ · REFRESHMENT",
                        "ACTIVE · WRITISTIC STUDIOS",
                        "DISCUSSIONS · DELHI UNIVERSITY",
                        "DISCUSSIONS · GLOBAL ENERGY EXPERIENCE",
                    ]}
                />
            </div>
        </section>
    );
};

export default Partners;
