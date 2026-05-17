import React from "react";
import { EXPERIENCE_ZONES } from "./constants";
import { SectionHeader, useReveal } from "./shared";
import {
    Brush,
    Disc3,
    Gamepad2,
    Lightbulb,
    Newspaper,
    Siren,
    Users,
} from "lucide-react";

const ICONS = {
    "Immersive Tech Showcase": Gamepad2,
    "Innovation Pavilion": Lightbulb,
    "Networking Lounge": Users,
    "Media Warfare Desk": Newspaper,
    "Crisis Inject Room": Siren,
    "Cultural Cinematic Floor": Disc3,
    "Doctrine Briefing Theatre": Brush,
};

// Asymmetric bento layout
const LAYOUT = [
    "lg:col-span-4 lg:row-span-2", // Gaming VR — big tile
    "lg:col-span-4", // Anime Art
    "lg:col-span-4", // Networking
    "lg:col-span-4", // Media Warfare
    "lg:col-span-4 lg:row-span-2", // Crisis Inject — big
    "lg:col-span-4", // Delegate Dance
    "lg:col-span-4", // Innovation Hub
];

const ExperienceZones = () => {
    const ref = useReveal();
    return (
        <section
            id="zones"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="zones-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-30" />
            <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader
                    index="10"
                    tag="Experience Zones · Live Universe"
                    title={
                        <>
                            <span className="text-stroke">Not Sessions.</span>
                            <br />
                            <span className="text-gradient-prime">Atmospheres.</span>
                        </>
                    }
                    subtitle="Seven concurrent zones. One operational universe. Plug in. Find your tribe. Build your circuit."
                    color="#00D1FF"
                />

                <div className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[180px] gap-5">
                    {EXPERIENCE_ZONES.map((z, i) => {
                        const Ic = ICONS[z.title] || Lightbulb;
                        return (
                            <div
                                key={z.title}
                                className={`tactical-card rounded-xl p-6 relative overflow-hidden group ${LAYOUT[i] || "lg:col-span-4"}`}
                                style={{
                                    background:
                                        "linear-gradient(180deg, rgba(17,17,17,0.85), rgba(9,9,9,0.95))",
                                }}
                                data-testid={`zone-${z.title.toLowerCase().replace(/[\s&]+/g, "-")}`}
                            >
                                <div
                                    className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 group-hover:opacity-40 transition"
                                    style={{
                                        background: `radial-gradient(circle, ${z.accent}, transparent 60%)`,
                                        filter: "blur(20px)",
                                    }}
                                />
                                <div className="flex items-center justify-between mb-4">
                                    <div
                                        className="w-11 h-11 grid place-items-center border"
                                        style={{ color: z.accent, borderColor: z.accent }}
                                    >
                                        <Ic size={20} />
                                    </div>
                                    <span
                                        className="font-mono text-[10px] tracking-[0.3em]"
                                        style={{ color: z.accent }}
                                    >
                                        ZONE 0{i + 1}
                                    </span>
                                </div>
                                <div className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-white">
                                    {z.title}
                                </div>
                                <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/50 mt-1.5">
                                    {z.sub}
                                </div>
                                {/* large tiles get a sub-vis */}
                                {LAYOUT[i]?.includes("row-span-2") && (
                                    <div className="absolute bottom-5 right-5 left-5 flex items-end justify-between">
                                        <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                                            ◆ FEATURED EXPERIENCE
                                        </div>
                                        <Ic
                                            size={68}
                                            className="opacity-15"
                                            style={{ color: z.accent }}
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ExperienceZones;
