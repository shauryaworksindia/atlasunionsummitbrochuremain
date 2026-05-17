import React from "react";
import { ASSETS } from "./constants";
import {
    SectionHeader,
    useReveal,
    HologramFrame,
    CubeCluster,
} from "./shared";
import {
    Crosshair,
    Eye,
    GlobeLock,
    Network,
    Radar,
    ShieldAlert,
    Wifi,
} from "lucide-react";

const SimulationCorps = () => {
    const ref = useReveal();
    return (
        <section
            id="corps"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="corps-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-40" />
            <div className="absolute inset-0 atlas-scanlines opacity-50" />
            <div
                className="absolute top-1/2 -translate-y-1/2 left-0 w-[600px] h-[600px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,209,255,0.16), transparent 60%)",
                    filter: "blur(70px)",
                }}
            />
            <CubeCluster
                cubes={[
                    { top: "10%", right: "8%", size: 50, tint: "cyan", delay: 0, opacity: 0.5 },
                    { bottom: "12%", right: "20%", size: 36, tint: "purple", delay: 1.4, opacity: 0.45 },
                ]}
            />

            <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Hologram — visible on all viewports */}
                <div className="lg:col-span-5 reveal order-2 lg:order-1">
                    <HologramFrame
                        src={ASSETS.blueKnight}
                        tint="blue"
                        tag="CLASSIFIED · LEVEL 5"
                        id="OPS-CORPS-26"
                        status="LIVE FEED"
                        className="rounded-2xl aspect-[4/5] max-w-md mx-auto lg:max-w-none"
                        glowClass="glow-blue"
                        testid="corps-character-holo"
                    />
                    <div className="hidden lg:flex items-center justify-between mt-4 font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                        <span>SIG · 0x9F-AC-26</span>
                        <span className="text-[#00D1FF]">⊹ DECRYPTED</span>
                    </div>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2">
                    <SectionHeader
                        index="06"
                        tag="Atlas Simulation Corps · Classified Cell"
                        title={
                            <>
                                A <span className="text-gradient-cyber">Classified</span>
                                <br />
                                Global Mission.
                            </>
                        }
                        subtitle="Step into professional crisis-response roles across global institutions and emergency systems. WHO mandates. Intelligence analysts. Cybersecurity chiefs. Crisis operators. Tactical interfaces, operation maps, and live injects — designed by Atlas operations faculty."
                        color="#00D1FF"
                    />

                    <div className="reveal flex flex-wrap gap-2 mb-8 font-mono text-[10px] tracking-[0.3em] uppercase">
                        {[
                            "WHO · Officer",
                            "MI6 · Analyst",
                            "NSA · Cyber Chief",
                            "FEMA · Crisis Ops",
                            "Interpol · Liaison",
                        ].map((r) => (
                            <span
                                key={r}
                                className="border border-[#00D1FF]/40 px-3 py-1.5 text-[#00D1FF] bg-black/40"
                            >
                                {r}
                            </span>
                        ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                        {[
                            { icon: Network, t: "Operation Maps", d: "Live geo-political theatre with cross-agency comms." },
                            { icon: Radar, t: "Tactical Interfaces", d: "HUD-grade dashboards, classified intel briefs." },
                            { icon: ShieldAlert, t: "Crisis Injects", d: "Multi-vector attacks, hourly mandate shifts." },
                            { icon: Wifi, t: "Encrypted Comms", d: "Closed-channel diplomacy, signal-grade ops." },
                            { icon: Eye, t: "Intel Surveillance", d: "OSINT briefings, decryption rounds, leak fallout." },
                            { icon: GlobeLock, t: "Cyber Doctrine", d: "Build the next-gen rules of engagement." },
                        ].map((it) => {
                            const Ic = it.icon;
                            return (
                                <div
                                    key={it.t}
                                    className="reveal tactical-card p-5 rounded-xl"
                                    data-testid={`corps-cap-${it.t.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                    <Ic className="text-[#00D1FF]" size={18} />
                                    <div className="font-display font-bold text-sm mt-3 text-white">
                                        {it.t}
                                    </div>
                                    <div className="text-xs text-white/55 mt-1.5 leading-relaxed">
                                        {it.d}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="reveal mt-8 flex items-center gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-white/50">
                        <Crosshair size={14} className="text-[#00D1FF]" />
                        Live channel · OPS-CORPS-26
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SimulationCorps;
