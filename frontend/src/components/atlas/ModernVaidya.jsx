import React from "react";
import { SectionHeader, useReveal, Stamp } from "./shared";
import { Activity, Brain, Dna, HeartPulse, Microscope, Scan } from "lucide-react";

const ModernVaidya = () => {
    const ref = useReveal();
    return (
        <section
            id="vaidya"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="vaidya-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-30" />
            <div
                className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,209,255,0.18), transparent 60%)",
                    filter: "blur(60px)",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader
                    index="05"
                    tag="Council · Medical Operations"
                    title={
                        <>
                            India's <span className="text-gradient-cyber">First</span>
                            <br />
                            <span className="text-stroke">Modern Vaidya Council</span>
                        </>
                    }
                    subtitle="A first-of-its-kind youth healthcare simulation combining traditional health thought, AI-assisted diagnostics and future medicine concepts. Operate inside biometric dashboards, evaluate VR procedures, brief on neuro-data."
                    color="#00D1FF"
                />

                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Big bento card: Holographic anatomy */}
                    <div className="reveal lg:col-span-7 tactical-card rounded-2xl p-8 md:p-10 relative overflow-hidden min-h-[420px]">
                        <Stamp color="#00D1FF">◆ Holographic Anatomy · LIVE</Stamp>

                        {/* CSS holo body */}
                        <div className="absolute right-6 top-6 bottom-6 w-1/2 hidden md:flex items-center justify-center pointer-events-none">
                            <div className="relative w-64 h-64">
                                <div className="holo-ring inset-0" />
                                <div
                                    className="holo-ring atlas-orbit"
                                    style={{
                                        inset: "20px",
                                        animationDuration: "20s",
                                    }}
                                />
                                <div
                                    className="holo-ring atlas-orbit"
                                    style={{
                                        inset: "40px",
                                        animationDuration: "30s",
                                        animationDirection: "reverse",
                                    }}
                                />
                                {/* DNA helix simulation */}
                                <div className="absolute inset-0 grid place-items-center">
                                    <Dna
                                        size={130}
                                        className="text-[#00D1FF] atlas-float"
                                        style={{
                                            filter: "drop-shadow(0 0 25px rgba(0,209,255,0.7))",
                                        }}
                                    />
                                </div>
                                {/* crosshairs */}
                                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 font-mono text-[10px] text-[#00D1FF] atlas-blink">
                                    ⊹
                                </span>
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 font-mono text-[10px] text-[#00D1FF] atlas-blink">
                                    ⊹
                                </span>
                                <span className="absolute top-1/2 -left-2 -translate-y-1/2 font-mono text-[10px] text-[#00D1FF] atlas-blink">
                                    ⊹
                                </span>
                                <span className="absolute top-1/2 -right-2 -translate-y-1/2 font-mono text-[10px] text-[#00D1FF] atlas-blink">
                                    ⊹
                                </span>
                            </div>
                        </div>

                        <div className="relative max-w-md">
                            <h3 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mt-4">
                                The Future of Medicine —
                                <span className="text-[#00D1FF]"> Simulated.</span>
                            </h3>
                            <p className="text-white/60 mt-3 text-sm md:text-base leading-relaxed">
                                Build clinical protocols. Debate AI ethics. Evaluate biometric
                                intelligence. Explore healthcare accountability, evaluation and decision-making under pressure. Diagnose
                                with VR-grade fidelity.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
                                {[
                                    "AI DX",
                                    "VR-SURG",
                                    "BIO-SCAN",
                                    "TELEMED",
                                    "NEURO-OPS",
                                ].map((t) => (
                                    <span
                                        key={t}
                                        className="border border-[#00D1FF]/40 px-2 py-1 text-[#00D1FF]"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* heartbeat trace */}
                        <div className="mt-10 relative h-12 border-y border-[#00D1FF]/20">
                            <svg
                                viewBox="0 0 800 50"
                                preserveAspectRatio="none"
                                className="absolute inset-0 w-full h-full"
                            >
                                <path
                                    d="M0 25 L100 25 L120 5 L140 45 L160 15 L180 35 L200 25 L300 25 L320 0 L340 50 L360 25 L500 25 L520 10 L540 40 L560 25 L800 25"
                                    fill="none"
                                    stroke="#00D1FF"
                                    strokeWidth="1.5"
                                    style={{
                                        filter: "drop-shadow(0 0 4px #00D1FF)",
                                    }}
                                />
                            </svg>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] tracking-[0.3em] text-[#00D1FF]">
                                72 BPM
                            </span>
                        </div>
                    </div>

                    {/* feature stack */}
                    <div className="lg:col-span-5 space-y-5">
                        {[
                            {
                                icon: Brain,
                                title: "AI Diagnostics Mandate",
                                desc: "Debate algorithmic decision-making in critical care.",
                            },
                            {
                                icon: Scan,
                                title: "VR Healthcare Protocols",
                                desc: "Audit immersive procedures and surgical readiness.",
                            },
                            {
                                icon: Activity,
                                title: "Biometric Intelligence",
                                desc: "Resolve real-time data ethics across populations.",
                            },
                            {
                                icon: HeartPulse,
                                title: "Doctor Evaluations",
                                desc: "Performance frameworks, accountability ops.",
                            },
                            {
                                icon: Microscope,
                                title: "Future Medicine Ops",
                                desc: "Bench-to-bedside policy in 90 minutes.",
                            },
                        ].map((it) => {
                            const Ic = it.icon;
                            return (
                                <div
                                    key={it.title}
                                    className="reveal tactical-card p-5 rounded-xl flex items-start gap-4"
                                    data-testid={`vaidya-feature-${it.title.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                    <div
                                        className="shrink-0 w-11 h-11 grid place-items-center border border-[#00D1FF]/50 text-[#00D1FF]"
                                        style={{
                                            boxShadow: "0 0 18px rgba(0,209,255,0.18)",
                                        }}
                                    >
                                        <Ic size={20} />
                                    </div>
                                    <div>
                                        <div className="font-display font-bold text-base text-white">
                                            {it.title}
                                        </div>
                                        <div className="text-sm text-white/55 mt-1">
                                            {it.desc}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ModernVaidya;
