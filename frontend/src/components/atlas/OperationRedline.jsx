import React from "react";
import { ASSETS } from "./constants";
import {
    SectionHeader,
    useReveal,
    MarqueeStrip,
    HologramFrame,
    CubeCluster,
} from "./shared";
import { AlertTriangle, RadioTower, Skull, Timer, Zap } from "lucide-react";

const OperationRedline = () => {
    const ref = useReveal();
    return (
        <section
            id="redline"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 overflow-hidden"
            data-testid="redline-section"
            style={{ backgroundColor: "rgba(7, 3, 3, 0.7)" }}
        >
            <div className="absolute inset-0 atlas-grid-red opacity-50" />
            <div className="absolute inset-0 atlas-scanlines opacity-70" />
            <div className="absolute inset-0 atlas-noise" />
            <div
                className="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(255,59,48,0.32), transparent 60%)",
                    filter: "blur(80px)",
                }}
            />
            <CubeCluster
                cubes={[
                    { top: "16%", left: "10%", size: 56, tint: "red", delay: 0, opacity: 0.45 },
                    { top: "60%", left: "4%", size: 36, tint: "red", delay: 1.6, opacity: 0.4 },
                ]}
            />

            <div className="absolute top-20 inset-x-0 z-10">
                <MarqueeStrip
                    speed={25}
                    color="#FF3B30"
                    items={[
                        "⚠ SYSTEM COMPROMISED",
                        "⚠ OPERATION REDLINE ENGAGED",
                        "⚠ BROADCAST HIJACKED",
                        "⚠ DELHI CIRCUIT · CODE BLACK",
                        "⚠ STAND BY FOR INJECTS",
                    ]}
                />
            </div>

            <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10 pt-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7">
                    <SectionHeader
                        index="07"
                        tag="Operation Redline · Crisis Theatre"
                        title={
                            <>
                                <span className="text-stroke-red">[REDLINE]</span>
                                <br />
                                <span className="text-gradient-red atlas-glitch-hover">
                                    Global Crisis. Live Response.
                                </span>
                            </>
                        }
                        subtitle="The flagship cyber-crisis vertical. Red alert systems. Military map overlays. Hacked broadcasts. Emergency screens. Operation countdowns. Every decision shapes the response."
                        color="#FF3B30"
                    />

                    <div
                        className="reveal tactical-card tactical-card-red rounded-2xl p-6 md:p-10 relative overflow-hidden"
                        style={{
                            background:
                                "linear-gradient(180deg, rgba(40,5,5,0.95), rgba(15,5,5,0.95))",
                        }}
                    >
                        <div className="flex items-center justify-between mb-6 font-mono text-[10px] tracking-[0.3em] uppercase">
                            <span className="text-[#FF3B30] flex items-center gap-2 atlas-blink">
                                <Skull size={14} /> CODE BLACK · ACTIVE
                            </span>
                            <span className="text-white/40">CH·09 ·  ENC·AES-256</span>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-3 mb-7">
                            {[
                                { icon: AlertTriangle, label: "ALERT", v: "RED" },
                                { icon: Timer, label: "COUNTDOWN", v: "07:42" },
                                { icon: RadioTower, label: "BROADCAST", v: "HIJACKED" },
                            ].map((it) => {
                                const Ic = it.icon;
                                return (
                                    <div
                                        key={it.label}
                                        className="border border-[#FF3B30]/40 p-3 bg-black/40 atlas-redline-pulse"
                                    >
                                        <div className="flex items-center gap-2 text-[#FF3B30]">
                                            <Ic size={14} />
                                            <span className="font-mono text-[10px] tracking-[0.3em]">
                                                {it.label}
                                            </span>
                                        </div>
                                        <div className="font-display text-2xl font-extrabold text-white mt-1.5">
                                            {it.v}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="font-display text-2xl xs:text-3xl md:text-4xl font-extrabold leading-tight text-white">
                            "All allied channels down.
                            <br />
                            <span className="text-[#FF3B30]">Build a new doctrine in 90 minutes.</span>"
                        </div>
                        <p className="mt-4 text-white/70 max-w-xl text-[14px] md:text-base leading-relaxed">
                            Multi-cell crisis with hacked broadcasts, narrative warfare, and live
                            inject decisions. Built with operational realism — every brief mirrors
                            a real-world contingency framework.
                        </p>

                        <div className="mt-6 p-3 bg-black/60 border border-[#FF3B30]/30 font-mono text-[10px] md:text-[11px] text-[#FF3B30]/85 leading-relaxed overflow-x-auto whitespace-pre-line break-words">
                            <span className="atlas-blink">▮</span> 00:00 SIGNAL LOST · 00:01 PROTOCOL_ATLAS LOADED · 00:02 ENC_BREACH @vector_07
                            <br />
                            <span className="text-white/60">&gt; redirect comms → corps_actual</span>
                            <br />
                            <span className="text-[#D4AF37]">&gt; await operator clearance...</span>
                            <span className="atlas-blink"> █</span>
                        </div>

                        <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#FF3B30]" />
                        <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#FF3B30]" />
                        <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#FF3B30]" />
                        <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#FF3B30]" />
                    </div>

                    <div className="reveal mt-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-[#FF3B30]">
                        <Zap size={14} />
                        OPERATION REDLINE · APPLY VIA F1 / SIMULATION TIER
                    </div>
                </div>

                <div className="lg:col-span-5 reveal">
                    <HologramFrame
                        src={ASSETS.orangeNinja}
                        tint="red"
                        tag="OPERATOR · CRISIS"
                        id="REDLINE-07"
                        status="ENGAGED"
                        className="rounded-2xl aspect-[4/5] max-w-md mx-auto lg:max-w-none"
                        glowClass="glow-red"
                        testid="redline-character-holo"
                    />
                </div>
            </div>
        </section>
    );
};

export default OperationRedline;
