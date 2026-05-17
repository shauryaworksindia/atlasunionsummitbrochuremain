import React from "react";
import { ASSETS, LINKS } from "./constants";
import {
    Particles,
    Stamp,
    LiveStamp,
    useReveal,
    HologramFrame,
    CubeCluster,
} from "./shared";
import { ArrowRight, Radio, Zap } from "lucide-react";

const Hero = () => {
    const ref = useReveal();
    return (
        <section
            id="top"
            ref={ref}
            className="relative min-h-[100svh] pt-24 md:pt-28 pb-16 overflow-hidden"
            data-testid="hero-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-60" />
            <div className="absolute inset-0 atlas-scanlines opacity-50" />
            <div className="absolute inset-0 atlas-noise" />
            <div
                className="absolute top-0 right-0 w-[80vw] h-[80vw] md:w-[60vw] md:h-[60vw] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(161,0,255,0.3), transparent 60%)",
                    filter: "blur(40px)",
                }}
            />
            <div
                className="absolute bottom-0 left-0 w-[70vw] h-[70vw] md:w-[50vw] md:h-[50vw] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,209,255,0.22), transparent 60%)",
                    filter: "blur(40px)",
                }}
            />
            <Particles count={50} color="#A100FF" />
            <CubeCluster
                cubes={[
                    { top: "12%", left: "8%", size: 50, tint: "cyan", delay: 0, opacity: 0.5 },
                    { top: "60%", left: "5%", size: 38, tint: "gold", delay: 1.4, opacity: 0.4 },
                    { top: "75%", right: "8%", size: 56, tint: "purple", delay: 2.1, opacity: 0.45 },
                    { top: "22%", left: "48%", size: 28, tint: "purple", delay: 0.8, opacity: 0.35 },
                ]}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[80vh]">
                <div className="lg:col-span-7 space-y-6 md:space-y-8">
                    <div className="reveal flex flex-wrap items-center gap-3">
                        <Stamp color="#D4AF37" testid="hero-stamp">
                            ◆ Edition 2026 · Delhi
                        </Stamp>
                        <Stamp color="#FF3B30" testid="hero-stamp-classified">
                            REC · Live
                        </Stamp>
                        <span className="soundwave">
                            <span /> <span /> <span /> <span /> <span /> <span /> <span /> <span />
                        </span>
                    </div>

                    <h1
                        className="reveal font-display font-extrabold tracking-tighter leading-[0.86]"
                        data-testid="hero-title"
                    >
                        <span className="block text-[44px] xs:text-5xl sm:text-6xl md:text-7xl lg:text-[110px] glow-text-gold">
                            ATLAS
                        </span>
                        <span className="block text-[44px] xs:text-5xl sm:text-6xl md:text-7xl lg:text-[110px] text-gradient-prime">
                            UNION SUMMIT
                        </span>
                        <span className="block text-[88px] xs:text-[110px] sm:text-[150px] md:text-9xl lg:text-[180px] text-stroke leading-[0.85] tracking-tighter">
                            2026
                        </span>
                    </h1>

                    <p
                        className="reveal font-display text-lg sm:text-xl md:text-2xl text-white/90 max-w-xl"
                        data-testid="hero-tagline"
                    >
                        <em className="not-italic text-[#D4AF37] glow-text-gold">
                            “This is Where It Begins.”
                        </em>
                    </p>

                    <p className="reveal text-white/70 max-w-xl text-[15px] md:text-base leading-relaxed">
                        India’s next-generation cinematic youth summit ecosystem — built for future-focused delegates.
                        F1 precision · cyber tactical interfaces · immersive simulations · institutional-grade
                        experiences. This is where it begins.
                    </p>

                    <div className="reveal flex flex-wrap gap-3 pt-2">
                        <a
                            href={LINKS.delegate}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-atlas btn-atlas-gold w-full sm:w-auto justify-center"
                            data-testid="hero-apply-delegate-btn"
                        >
                            <Zap size={16} /> Apply as Delegate
                            <ArrowRight size={16} />
                        </a>
                        <a
                            href={LINKS.secretariat}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-atlas btn-atlas-blue w-full sm:w-auto justify-center"
                            data-testid="hero-join-secretariat-btn"
                        >
                            <Radio size={16} /> Join Secretariat
                        </a>
                    </div>

                    <div className="reveal flex flex-wrap items-center gap-4 pt-6 border-t border-white/5">
                        <LiveStamp />
                        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/45">
                            ◆ 09 councils · 02 free online · 500+ expected participants
                        </span>
                    </div>

                    {/* Mobile compact stats strip */}
                    <div className="lg:hidden reveal grid grid-cols-4 gap-2 mt-2">
                        {[
                            { k: "Councils", v: "09" },
                            { k: "Free", v: "02" },
                            { k: "Premium", v: "03" },
                            { k: "Langs", v: "2" },
                        ].map((it) => (
                            <div
                                key={it.k}
                                className="border border-white/10 bg-black/45 backdrop-blur p-2.5 text-center"
                                data-testid={`hero-stat-${it.k.toLowerCase()}`}
                            >
                                <div className="font-mono text-[8.5px] tracking-[0.25em] text-white/50 uppercase">
                                    {it.k}
                                </div>
                                <div className="font-display text-lg font-extrabold mt-0.5 text-[#00D1FF]">
                                    {it.v}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right column — hologram frame visible on ALL viewports */}
                <div className="lg:col-span-5 reveal">
                    <div className="relative">
                        <HologramFrame
                            src={ASSETS.purpleMage}
                            tint="purple"
                            tag="PROJECTION · OPERATOR 01"
                            id="ID·AU-26"
                            status="STREAMING"
                            className="rounded-2xl aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] max-w-md mx-auto lg:max-w-none"
                            glowClass="glow-purple"
                            testid="hero-character-holo"
                        />
                        {/* Floating tactical HUD chip — desktop only */}
                        <div className="absolute -bottom-5 -right-3 sm:-right-5 tactical-card border-[#FF3B30]/40 px-4 py-3 atlas-redline-pulse hidden md:block">
                            <div className="font-mono text-[10px] tracking-[0.35em] text-[#FF3B30]">
                                ⚠ REDLINE · LIVE
                            </div>
                        </div>
                        {/* small ID telemetry chip top-right */}
                        <div className="absolute -top-3 -left-3 hidden md:flex border border-[#00D1FF]/40 bg-black/70 backdrop-blur px-3 py-2 font-mono text-[10px] tracking-[0.3em] text-[#00D1FF] uppercase">
                            ◆ Channel · ENC-AES
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
