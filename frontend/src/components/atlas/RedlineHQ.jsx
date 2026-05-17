import React from "react";
import { ASSETS } from "./constants";
import {
    SectionHeader,
    useReveal,
    Stamp,
    HologramFrame,
    CubeCluster,
} from "./shared";
import {
    Activity,
    BatteryCharging,
    Coffee,
    CupSoda,
    Headphones,
    LayoutDashboard,
    Monitor,
    ScanLine,
    Sofa,
    Soup,
    Wifi,
} from "lucide-react";

const HQ_ZONES = [
    {
        icon: LayoutDashboard,
        title: "Command Dashboards",
        tag: "[OPERATE]",
        desc: "Live committee telemetry · cross-cell signal · op-status overlays.",
        c: "#00D1FF",
    },
    {
        icon: Monitor,
        title: "Operator Workstations",
        tag: "[OPERATE]",
        desc: "Multi-screen stations for press, intel, simulation operators.",
        c: "#00D1FF",
    },
    {
        icon: ScanLine,
        title: "Briefing Theatre",
        tag: "[BRIEF]",
        desc: "AV-grade auditorium · live faculty briefs · mid-cycle pivots.",
        c: "#A100FF",
    },
    {
        icon: Activity,
        title: "Tactical Telemetry Wall",
        tag: "[OPERATE]",
        desc: "Wall-scale dashboards tracking each committee in real time.",
        c: "#D4AF37",
    },
    {
        icon: Soup,
        title: "Refuel Bay",
        tag: "[REFUEL]",
        desc: "Hot meals · ramen · sushi · curated power snacks for operators.",
        c: "#FF3B30",
    },
    {
        icon: CupSoda,
        title: "Hydration Station",
        tag: "[REFUEL]",
        desc: "Cold-brew · electrolyte mixes · sparkling water on tap.",
        c: "#00D1FF",
    },
    {
        icon: BatteryCharging,
        title: "Charging Bays",
        tag: "[OPERATE]",
        desc: "Wireless · USB-C · laptop docks · portable power banks.",
        c: "#D4AF37",
    },
    {
        icon: Headphones,
        title: "Ambient Audio Suites",
        tag: "[RELAX]",
        desc: "Curated lo-fi · cinematic OSTs · silent decompression rooms.",
        c: "#A100FF",
    },
    {
        icon: Sofa,
        title: "Operator Wellness Lounge",
        tag: "[RELAX]",
        desc: "Modular seating · soft neon · mid-cycle recovery zone.",
        c: "#D4AF37",
    },
    {
        icon: Wifi,
        title: "Secure Network Mesh",
        tag: "[OPERATE]",
        desc: "Fast WiFi 6 across HQ · isolated press uplink · zero throttling.",
        c: "#00D1FF",
    },
    {
        icon: Coffee,
        title: "Espresso Bar",
        tag: "[REFUEL]",
        desc: "Barista corner — single-origin pours, signature Atlas blend.",
        c: "#D4AF37",
    },
];

const RedlineHQ = () => {
    const ref = useReveal();
    return (
        <section
            id="hq"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="hq-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-30" />
            <div className="absolute inset-0 atlas-scanlines opacity-40" />
            <div
                className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(212,175,55,0.16), transparent 60%)",
                    filter: "blur(70px)",
                }}
            />
            <div
                className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
                style={{
                    background:
                        "radial-gradient(circle, rgba(0,209,255,0.14), transparent 60%)",
                    filter: "blur(70px)",
                }}
            />
            <CubeCluster
                cubes={[
                    { top: "8%", right: "12%", size: 50, tint: "gold", delay: 0, opacity: 0.5 },
                    { bottom: "10%", left: "8%", size: 40, tint: "cyan", delay: 1.2, opacity: 0.5 },
                ]}
            />

            <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-7">
                    <SectionHeader
                        index="08"
                        tag="Redline HQ · Cyber Operations Bunker"
                        title={
                            <>
                                The Cyber
                                <br />
                                <span className="text-gradient-prime">Operations Bunker.</span>
                            </>
                        }
                        subtitle="Built like an operations hub. Curated like a premium summit lounge. Command dashboards, telemetry walls, and operator wellness — every break feels like a mid-race pit stop."
                        color="#D4AF37"
                    />

                    <div className="reveal mb-6">
                        <Stamp color="#D4AF37">◆ HQ Manifest · Curated Zones</Stamp>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                        {HQ_ZONES.map((z) => {
                            const Ic = z.icon;
                            return (
                                <div
                                    key={z.title}
                                    className="reveal tactical-card rounded-xl p-5 relative overflow-hidden group"
                                    data-testid={`hq-zone-${z.title.toLowerCase().replace(/\s+/g, "-")}`}
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <div
                                            className="w-10 h-10 grid place-items-center border"
                                            style={{ color: z.c, borderColor: z.c }}
                                        >
                                            <Ic size={18} />
                                        </div>
                                        <span
                                            className="font-mono text-[10px] tracking-[0.3em]"
                                            style={{ color: z.c }}
                                        >
                                            {z.tag}
                                        </span>
                                    </div>
                                    <div className="font-display text-base font-bold text-white">
                                        {z.title}
                                    </div>
                                    <div className="text-xs text-white/55 mt-1.5 leading-relaxed">
                                        {z.desc}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="lg:col-span-5 lg:sticky lg:top-28 reveal space-y-5">
                    <HologramFrame
                        src={ASSETS.mnemosa}
                        tint="gold"
                        tag="MEDIA · ATMOSPHERE"
                        id="HQ-AU-26"
                        status="ON AIR"
                        className="rounded-2xl aspect-[4/5] max-w-md mx-auto lg:max-w-none"
                        glowClass="glow-gold"
                        testid="hq-character-holo"
                    />
                    <div className="tactical-card tactical-card-gold rounded-2xl p-6 md:p-7 relative overflow-hidden">
                        <Stamp color="#D4AF37">◆ Operating Philosophy</Stamp>
                        <div className="font-display text-xl md:text-2xl font-extrabold mt-4 leading-tight">
                            "If diplomacy is a race —
                            <br />
                            this is the <span className="text-[#D4AF37]">paddock.</span>"
                        </div>
                        <p className="text-white/60 text-sm mt-3">
                            HQ is engineered around operator focus. No noise, no chaos —
                            just controlled premium intensity.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RedlineHQ;
