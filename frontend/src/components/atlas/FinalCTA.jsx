import React from "react";
import { ASSETS, LINKS } from "./constants";
import { useReveal } from "./shared";
import { ArrowRight, Radio, Zap } from "lucide-react";

const FinalCTA = () => {
    const ref = useReveal();
    return (
        <section
            ref={ref}
            className="relative min-h-[100svh] flex items-center justify-center py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="final-cta-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-50" />
            <div className="absolute inset-0 atlas-scanlines" />
            <div className="absolute inset-0 atlas-noise" />
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[1100px] max-h-[1100px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(161,0,255,0.3), rgba(0,209,255,0.18) 40%, transparent 60%)",
                    filter: "blur(80px)",
                }}
            />
            <div className="absolute inset-0 atlas-vignette" />

            {/* skyline silhouette CSS */}
            <div className="absolute bottom-0 inset-x-0 h-[280px] pointer-events-none">
                <svg
                    viewBox="0 0 1440 280"
                    preserveAspectRatio="none"
                    className="w-full h-full"
                >
                    <defs>
                        <linearGradient id="city" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0" stopColor="#0a0a0a" stopOpacity="0" />
                            <stop offset="1" stopColor="#0a0a0a" stopOpacity="0.95" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M0 280 L0 200 L40 200 L40 160 L80 160 L80 180 L120 180 L120 130 L160 130 L160 170 L200 170 L200 100 L240 100 L240 150 L280 150 L280 90 L320 90 L320 140 L360 140 L360 170 L400 170 L400 120 L440 120 L440 80 L480 80 L480 130 L520 130 L520 60 L560 60 L560 110 L600 110 L600 150 L640 150 L640 100 L680 100 L680 70 L720 70 L720 130 L760 130 L760 90 L800 90 L800 150 L840 150 L840 100 L880 100 L880 60 L920 60 L920 110 L960 110 L960 140 L1000 140 L1000 90 L1040 90 L1040 130 L1080 130 L1080 70 L1120 70 L1120 110 L1160 110 L1160 150 L1200 150 L1200 100 L1240 100 L1240 130 L1280 130 L1280 90 L1320 90 L1320 140 L1360 140 L1360 110 L1400 110 L1400 160 L1440 160 L1440 280 Z"
                        fill="url(#city)"
                        opacity="0.9"
                    />
                </svg>
                {/* skyline neon spots */}
                {[
                    { x: "8%", y: "70%", c: "#A100FF" },
                    { x: "20%", y: "55%", c: "#00D1FF" },
                    { x: "33%", y: "65%", c: "#D4AF37" },
                    { x: "47%", y: "60%", c: "#FF3B30" },
                    { x: "60%", y: "55%", c: "#A100FF" },
                    { x: "78%", y: "65%", c: "#00D1FF" },
                    { x: "90%", y: "70%", c: "#D4AF37" },
                ].map((s, i) => (
                    <span
                        key={i}
                        className="absolute rounded-full atlas-spark"
                        style={{
                            left: s.x,
                            top: s.y,
                            width: "6px",
                            height: "6px",
                            background: s.c,
                            boxShadow: `0 0 12px ${s.c}, 0 0 30px ${s.c}`,
                        }}
                    />
                ))}
            </div>

            {/* atlas logo watermark */}
            <img
                src={ASSETS.logo}
                alt=""
                aria-hidden
                className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full opacity-20 atlas-orbit"
                style={{
                    filter:
                        "drop-shadow(0 0 80px rgba(161,0,255,0.5)) drop-shadow(0 0 140px rgba(0,209,255,0.3))",
                    animationDuration: "60s",
                }}
            />

            <div className="relative z-10 max-w-5xl mx-auto text-center">
                <div className="reveal font-mono text-[11px] tracking-[0.45em] uppercase text-[#FF3B30] mb-6 atlas-blink">
                    ◆ Final Transmission · 2026
                </div>
                <h2
                    className="reveal font-display text-[44px] xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.86]"
                    data-testid="final-headline"
                >
                    <span className="block text-stroke">"Delhi Circuit</span>
                    <span className="block text-gradient-red atlas-glitch-hover glow-text-red">
                        Isn't Ready."
                    </span>
                </h2>

                <div className="atlas-divider my-10 md:my-12" />

                <div className="reveal font-mono text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] mb-4 glow-text-gold">
                    ◆ ATLAS UNION SUMMIT 2026
                </div>
                <h3 className="reveal font-display text-2xl xs:text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tighter px-4">
                    <em className="not-italic text-gradient-prime">
                        This is Where It Begins.
                    </em>
                </h3>

                <div className="reveal mt-10 md:mt-12 flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center px-4 max-w-md sm:max-w-none mx-auto">
                    <a
                        href={LINKS.delegate}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-atlas btn-atlas-gold justify-center"
                        data-testid="final-apply-btn"
                    >
                        <Zap size={16} /> Apply Now <ArrowRight size={16} />
                    </a>
                    <a
                        href={LINKS.secretariat}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-atlas btn-atlas-blue justify-center"
                        data-testid="final-secretariat-btn"
                    >
                        <Radio size={16} /> Join Secretariat
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
