import React from "react";
import { SectionHeader, useReveal, Stamp } from "./shared";
import { Award, Filter, KeyRound, Users } from "lucide-react";

const Subsidized = () => {
    const ref = useReveal();
    return (
        <section
            id="access"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="subsidized-section"
        >
            <div className="absolute inset-0 atlas-grid-gold opacity-30" />
            <div
                className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(212,175,55,0.25), transparent 60%)",
                    filter: "blur(60px)",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7">
                    <SectionHeader
                        index="04"
                        tag="Selective Subsidized Access Model"
                        title={
                            <>
                                Not everyone gets selected.
                                <br />
                                <span className="text-gradient-prime">
                                    Those who do, operate differently.
                                </span>
                            </>
                        }
                        subtitle="Atlas is built selectively. Our subsidy model unlocks premium access for the right operators — not the loudest applicants. Curated intake. Verified merit. Premium accessibility."
                        color="#D4AF37"
                    />

                    <div className="grid sm:grid-cols-2 gap-5 reveal">
                        {[
                            {
                                icon: KeyRound,
                                title: "Scholarship Access",
                                desc: "Subsidized seats for high-impact applicants. Apply with intent, get tracked by signal.",
                            },
                            {
                                icon: Filter,
                                title: "Selective Intake",
                                desc: "Each council is filtered. Not a registration counter — a curated cohort.",
                            },
                            {
                                icon: Users,
                                title: "Curated Participation",
                                desc: "Pods are balanced for diversity of region, school, vertical, and skill.",
                            },
                            {
                                icon: Award,
                                title: "Premium Accessibility",
                                desc: "Exclusive ≠ inaccessible. The bar is high — the door is open.",
                            },
                        ].map((it) => {
                            const Ic = it.icon;
                            return (
                                <div
                                    key={it.title}
                                    className="tactical-card tactical-card-gold p-6 rounded-xl"
                                    data-testid={`subsidy-card-${it.title.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                    <Ic className="text-[#D4AF37]" size={20} />
                                    <div className="font-display text-lg font-bold mt-4 text-white">
                                        {it.title}
                                    </div>
                                    <div className="text-sm text-white/55 mt-2 leading-relaxed">
                                        {it.desc}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right pillar: stat slab */}
                <div className="lg:col-span-5">
                    <div className="reveal tactical-card tactical-card-gold p-8 rounded-2xl relative overflow-hidden">
                        <Stamp color="#D4AF37">◆ Intake Snapshot · 2026</Stamp>
                        <div className="mt-6 space-y-5">
                            {[
                                { k: "Selective intake active", v: " ", bar: 38, c: "#D4AF37" },
                                {
                                    k: "Subsidy distribution",
                                    v: "26 seats",
                                    bar: 60,
                                    c: "#A100FF",
                                },
                                {
                                    k: "International outreach active",
                                    v: " ",
                                    bar: 75,
                                    c: "#00D1FF",
                                },
                                {
                                    k: "Returning operators",
                                    v: "31%",
                                    bar: 31,
                                    c: "#FF3B30",
                                },
                            ].map((s) => (
                                <div key={s.k}>
                                    <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.25em] uppercase">
                                        <span className="text-white/55">{s.k}</span>
                                        <span style={{ color: s.c }}>{s.v}</span>
                                    </div>
                                    <div className="mt-2 h-1.5 bg-white/5 overflow-hidden">
                                        <div
                                            className="h-full"
                                            style={{
                                                width: `${s.bar}%`,
                                                background: s.c,
                                                boxShadow: `0 0 10px ${s.c}`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="mt-7 text-xs font-mono tracking-[0.2em] uppercase text-white/40">
                            ◆ Atlas runs a selective curated intake. Apply early.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Subsidized;
