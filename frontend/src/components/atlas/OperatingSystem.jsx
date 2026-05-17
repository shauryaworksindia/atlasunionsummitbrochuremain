import React from "react";
import { SectionHeader, useReveal, Stamp, CubeCluster, Cube } from "./shared";
import {
    Award,
    Briefcase,
    Building2,
    Compass,
    GraduationCap,
    Handshake,
    Network,
    ScrollText,
    Sparkles,
    Users,
} from "lucide-react";

const STATS = [
    { v: "09", k: "Councils", c: "#00D1FF" },
        { v: "500+", k: "Participants", c: "#D4AF37" },
        { v: " ", k: "Institutional outreach active", c: "#A100FF" },
        { v: " ", k: "International participation initiatives active", c: "#FF3B30" },
    { v: "72hr", k: "Operations", c: "#00D1FF" },
    { v: "EN/HI", k: "Languages", c: "#D4AF37" },
];

const PILLARS = [
    {
        icon: Compass,
        title: "Live Operational Simulation",
        desc: "Each council is built on structured real-world inspired frameworks across law, healthcare, policy, technology and governance.",
        c: "#00D1FF",
    },
    {
        icon: GraduationCap,
        title: "Educational Credibility",
        desc: "Curriculum-aligned with UN protocols, parliamentary procedure, and modern crisis-response doctrine.",
        c: "#D4AF37",
    },
    {
        icon: Handshake,
        title: "Institutional Networking",
        desc: "Curated rooms for school principals, university chairs, and industry partners alongside delegates.",
        c: "#A100FF",
    },
    {
        icon: Award,
        title: "Leadership Exposure",
        desc: "Selected participants may receive networking, exposure and opportunity access through the wider ecosystem.",
        c: "#FF3B30",
    },
    {
        icon: ScrollText,
        title: "Operational Realism",
        desc: "Every brief, every inject is reviewed by a doctrine board — no fantasy, full executable detail.",
        c: "#00D1FF",
    },
    {
        icon: Sparkles,
        title: "Immersive Tech Integration",
        desc: "Live dashboards, AI-assisted preparation systems and immersive digital interfaces designed for next-generation delegates.",
        c: "#D4AF37",
    },
];

const OperatingSystem = () => {
    const ref = useReveal();
    return (
        <section
            id="os"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="os-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-30" />
            <div className="absolute inset-0 atlas-scanlines opacity-40" />
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,209,255,0.16), rgba(161,0,255,0.12) 40%, transparent 65%)",
                    filter: "blur(80px)",
                }}
            />
            <CubeCluster
                cubes={[
                    { top: "6%", left: "6%", size: 56, tint: "cyan", delay: 0, opacity: 0.55 },
                    { top: "70%", right: "4%", size: 70, tint: "purple", delay: 1.6, opacity: 0.5 },
                    { top: "30%", right: "12%", size: 36, tint: "gold", delay: 2.2, opacity: 0.5 },
                ]}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader
                    index="02"
                    tag="Atlas OS · Operating System"
                    title={
                        <>
                            Not just a summit.
                            <br />
                            <span className="text-gradient-prime">
                                An operating system for the next generation.
                            </span>
                        </>
                    }
                    subtitle="Atlas Union Summit is engineered as a complete youth-leadership operating system — institutional, educational, technological, and emotionally immersive. Built to be globally credible. Built to be executable."
                    color="#00D1FF"
                />

                {/* STATS BAND */}
                <div
                    className="reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 mb-14 md:mb-20"
                    data-testid="os-stats"
                >
                    {STATS.map((s) => (
                        <div
                            key={s.k}
                            className="tactical-card p-4 md:p-5 rounded-xl relative overflow-hidden group"
                            data-testid={`os-stat-${s.k.toLowerCase()}`}
                        >
                            <span
                                className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-15 group-hover:opacity-30 transition"
                                style={{
                                    background: `radial-gradient(circle, ${s.c}, transparent 60%)`,
                                }}
                            />
                            <div className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/45">
                                {s.k}
                            </div>
                            <div
                                className="font-display text-3xl md:text-4xl font-black mt-1 leading-none"
                                style={{ color: s.c, textShadow: `0 0 18px ${s.c}66` }}
                            >
                                {s.v}
                            </div>
                        </div>
                    ))}
                </div>

                {/* PILLARS */}
                <div className="reveal mb-8 flex items-center justify-between flex-wrap gap-3">
                    <Stamp color="#00D1FF">◆ Operating Pillars</Stamp>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                        Doctrine · Curriculum · Tech · Network
                    </div>
                </div>
                <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-16 md:mb-20">
                    {PILLARS.map((p) => {
                        const Ic = p.icon;
                        return (
                            <div
                                key={p.title}
                                className="tactical-card p-6 rounded-xl relative overflow-hidden group"
                                data-testid={`os-pillar-${p.title.toLowerCase().replace(/\s+/g, "-")}`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div
                                        className="w-11 h-11 grid place-items-center border"
                                        style={{ color: p.c, borderColor: p.c }}
                                    >
                                        <Ic size={18} />
                                    </div>
                                    <span className="cube-mini" style={{ color: p.c }} />
                                </div>
                                <div className="font-display text-lg font-bold text-white">
                                    {p.title}
                                </div>
                                <div className="text-sm text-white/55 mt-2 leading-relaxed">
                                    {p.desc}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* INSTITUTIONAL BAND */}
                <div className="reveal grid lg:grid-cols-12 gap-5 md:gap-6">
                    <div className="lg:col-span-7 tactical-card tactical-card-gold rounded-2xl p-6 md:p-10 relative overflow-hidden">
                        <Stamp color="#D4AF37">◆ For Institutions</Stamp>
                        <div className="font-display text-2xl md:text-4xl font-extrabold mt-5 tracking-tight leading-tight">
                            Built to impress chairs.
                            <br />
                            <span className="text-gradient-prime">Engineered for delegates.</span>
                        </div>
                        <p className="text-white/65 mt-4 text-sm md:text-base max-w-2xl leading-relaxed">
                            Atlas Union Summit gives schools, colleges and sponsors a credible,
                            structured operating brief — curated cohorts, AI-graded position papers,
                            doctrine-board oversight, and full operational telemetry. Premium without
                            being performative.
                        </p>
                        <div className="mt-7 grid grid-cols-2 md:grid-cols-3 gap-3">
                            {[
                                { ic: Building2, l: "Institutional Brief" },
                                { ic: Users, l: "Curated Cohorts" },
                                { ic: Network, l: "Doctrine Board" },
                                { ic: Briefcase, l: "Sponsor Reports" },
                                { ic: Award, l: "Verified Recognition" },
                                { ic: ScrollText, l: "Curriculum Aligned" },
                            ].map((it) => {
                                const Ic = it.ic;
                                return (
                                    <div
                                        key={it.l}
                                        className="flex items-center gap-2 border border-white/10 p-2.5 hover:border-[#D4AF37]/50 transition"
                                    >
                                        <Ic size={14} className="text-[#D4AF37]" />
                                        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/65">
                                            {it.l}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="lg:col-span-5 tactical-card rounded-2xl p-6 md:p-10 relative overflow-hidden flex flex-col">
                        <Stamp color="#A100FF">◆ For Delegates</Stamp>
                        <div className="font-display text-2xl md:text-3xl font-extrabold mt-5 tracking-tight leading-tight">
                            Six tracks.
                            <br />
                            One operating circuit.
                        </div>
                        <ul className="mt-5 space-y-3 text-sm text-white/70">
                            {[
                                "Live operational simulation with live injects",
                                "Faculty briefings from policy, law, healthcare, cyber",
                                "AI-graded position papers + real feedback",
                                "Networking lounges with industry partners",
                                "Operator wellness suite at Redline HQ",
                                "Verified Atlas certificates + alumni access",
                            ].map((l) => (
                                <li key={l} className="flex items-start gap-3">
                                    <span className="cube-mini mt-1.5 text-[#A100FF]" />
                                    <span>{l}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="absolute -bottom-6 -right-6 opacity-50">
                            <Cube size={70} tint="purple" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OperatingSystem;
