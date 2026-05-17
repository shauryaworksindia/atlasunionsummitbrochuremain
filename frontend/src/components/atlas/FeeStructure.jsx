import React from "react";
import {
    STANDARD_COMMITTEES,
    PREMIUM_COUNCILS,
    LINKS,
} from "./constants";
import {
    SectionHeader,
    useReveal,
    Stamp,
    CubeCluster,
    Cube,
} from "./shared";
import {
    ArrowUpRight,
    Cpu,
    Flag,
    Globe2,
    HeartPulse,
    Landmark,
    Newspaper,
    School,
    ShieldCheck,
    Stethoscope,
    Trophy,
} from "lucide-react";

const ICON = {
    UNSC: ShieldCheck,
    "Rajya Sabha": Landmark,
    "Lok Sabha": Landmark,
    UNHRC: HeartPulse,
    "Modern Vaidya Council": Stethoscope,
    "Atlas Simulation Corps": Cpu,
    "F1 Council": Trophy,
};

const Card = ({
    title,
    sub,
    fee,
    icon: Icon,
    color = "#00D1FF",
    accent = "",
    badge,
    extra,
    feeNote = "DEL · FEE",
    testid,
}) => (
    <div
        className={`holo-card ${accent} p-6 md:p-7 relative overflow-hidden group`}
        data-testid={testid}
        style={{ minHeight: 220 }}
    >
        <span
            className="absolute top-0 left-0 w-12 h-[2px]"
            style={{ background: color }}
        />
        <span
            className="absolute top-0 left-0 h-12 w-[2px]"
            style={{ background: color }}
        />
        <div className="relative z-[1] flex items-start justify-between mb-5">
            <div
                className="w-11 h-11 grid place-items-center border bg-black/40 backdrop-blur"
                style={{ borderColor: color, color }}
            >
                {Icon ? <Icon size={20} /> : null}
            </div>
            {badge && (
                <span
                    className="font-mono text-[10px] tracking-[0.3em] uppercase px-2 py-1 border bg-black/40"
                    style={{ color, borderColor: color }}
                >
                    {badge}
                </span>
            )}
        </div>
        <div className="relative z-[1] font-display text-lg md:text-xl font-extrabold tracking-tight leading-tight text-white">
            {title}
        </div>
        {sub && (
            <div className="relative z-[1] font-mono text-[10px] tracking-[0.25em] uppercase text-white/45 mt-1">
                {sub}
            </div>
        )}
        {extra && (
            <p className="relative z-[1] text-white/55 text-[13px] mt-3 leading-relaxed">
                {extra}
            </p>
        )}
        <div className="relative z-[1] mt-6 flex items-end justify-between">
            <div>
                <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                    {feeNote}
                </div>
                <div
                    className="font-display text-3xl md:text-4xl font-extrabold mt-1 price-shimmer"
                    style={{
                        WebkitTextFillColor: "transparent",
                        textShadow: `0 0 24px ${color}55`,
                    }}
                >
                    ₹{Number(fee).toLocaleString("en-IN")}
                </div>
            </div>
            <ArrowUpRight
                size={20}
                className="text-white/30 group-hover:text-white transition group-hover:rotate-12"
            />
        </div>
    </div>
);

const FeeStructure = () => {
    const ref = useReveal();
    return (
        <section
            id="fees"
            ref={ref}
            className="relative py-16 md:py-28 lg:py-32 px-5 md:px-8 overflow-hidden"
            data-testid="fees-section"
        >
            <div className="absolute inset-0 atlas-grid opacity-30" />
            <CubeCluster
                cubes={[
                    { top: "8%", right: "6%", size: 60, tint: "gold", delay: 0, opacity: 0.5 },
                    { top: "60%", left: "4%", size: 40, tint: "cyan", delay: 1.6, opacity: 0.5 },
                    { bottom: "8%", right: "20%", size: 32, tint: "purple", delay: 2.4, opacity: 0.45 },
                ]}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <SectionHeader
                    index="03"
                    tag="Delegate Fee Structure · Verified Pricing"
                    title={
                        <>
                            <span className="text-stroke">Pay Once.</span>
                            <br />
                            <span className="text-gradient-prime">Operate Like Elite.</span>
                        </>
                    }
                        subtitle="Transparent fee tiers across nine councils. Holographic pricing — every tier represents a curated delegate access category. Two flagship online committees are free, no catch."
                    color="#D4AF37"
                />

                {/* STANDARD */}
                <div className="reveal mb-6 flex items-center justify-between flex-wrap gap-3">
                    <Stamp color="#00D1FF">◆ Tier 01 · Standard Councils · ₹1000</Stamp>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                        Diplomacy Core
                    </div>
                </div>

                <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-14 md:mb-16">
                    {STANDARD_COMMITTEES.map((c) => (
                        <Card
                            key={c.name}
                            title={c.name}
                            sub={c.full}
                            fee={c.fee}
                            icon={ICON[c.name] || Flag}
                            color="#00D1FF"
                            testid={`fee-card-${c.name.toLowerCase().replace(/\s+/g, "-")}`}
                        />
                    ))}
                </div>

                {/* PREMIUM */}
                <div className="reveal mb-6 flex items-center justify-between flex-wrap gap-3">
                    <Stamp color="#D4AF37">◆ Tier 02 · Premium Councils · ₹1200</Stamp>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase">
                        Flagship Ops
                    </div>
                </div>

                <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-14 md:mb-16">
                    {PREMIUM_COUNCILS.map((c) => (
                        <Card
                            key={c.name}
                            title={c.name}
                            sub={c.tag}
                            extra={c.desc}
                            fee={c.fee}
                            badge="PREMIUM"
                            icon={ICON[c.name]}
                            color="#D4AF37"
                            accent="holo-card-gold"
                            testid={`fee-card-${c.name.toLowerCase().replace(/\s+/g, "-")}`}
                        />
                    ))}
                </div>

                {/* MEDIA + SCHOOL */}
                <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-16 md:mb-20">
                    <Card
                        title="International Press"
                        sub="Media Experience · Narrative Ops"
                        fee={700}
                        icon={Newspaper}
                        color="#A100FF"
                        badge="MEDIA"
                        accent="holo-card-purple"
                        extra="Photojournalism · live broadcasts · op-eds · documentary cuts. Build your own newsroom inside HQ."
                        testid="fee-card-international-press"
                    />
                    <Card
                        title="School Delegate Access"
                        sub="School Delegate Tier · Mentor Pods"
                        fee={800}
                        icon={School}
                        color="#FF3B30"
                        badge="SCHOOL"
                        accent="holo-card-red"
                        extra="Curated mentorship pods. Operate alongside university circuits without the friction."
                        testid="fee-card-school-delegates"
                    />
                </div>

                {/* FREE ONLINE REVEAL */}
                <div
                    className="reveal relative rounded-3xl overflow-hidden border border-white/5 bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a]"
                    data-testid="free-reveal-panel"
                >
                    <div className="absolute inset-0 atlas-grid-gold opacity-60" />
                    <div className="absolute inset-0 atlas-scanlines" />
                    <div
                        className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle, rgba(212,175,55,0.4), transparent 60%)",
                            filter: "blur(60px)",
                        }}
                    />
                    <div
                        className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full"
                        style={{
                            background:
                                "radial-gradient(circle, rgba(161,0,255,0.36), transparent 60%)",
                            filter: "blur(60px)",
                        }}
                    />
                    <div className="absolute top-4 right-4 hidden md:block">
                        <Cube size={60} tint="gold" />
                    </div>
                    <div className="absolute bottom-4 left-4 hidden md:block">
                        <Cube size={44} tint="purple" />
                    </div>

                    <div className="relative z-10 p-7 md:p-14 grid lg:grid-cols-2 gap-10 items-center">
                        <div>
                            <Stamp color="#D4AF37">
                                ◆ Online Experience · Selective Subsidy
                            </Stamp>
                            <h3 className="mt-6 font-display text-[44px] xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.86]">
                                <span className="block text-stroke-gold">ONLINE</span>
                                <span className="block text-gradient-prime atlas-glitch-hover">
                                    ACCESS
                                </span>
                                <span className="block text-[#D4AF37] glow-text-gold atlas-glitch-hover">
                                    — FREE.
                                </span>
                            </h3>
                            <p className="mt-6 text-white/75 max-w-md text-[15px] md:text-base leading-relaxed">
                                Two flagship councils — <strong className="text-white">UNGA</strong>{" "}
                                and <strong className="text-white">AIPPM</strong> — run online at
                                <span className="text-[#00D1FF]"> ₹0</span>. No catch. Curated,
                                selective, fully operational.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <a
                                    href={LINKS.delegate}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-atlas btn-atlas-gold w-full sm:w-auto justify-center"
                                    data-testid="fees-free-apply-btn"
                                >
                                    Claim Online Seat ⚡
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 md:gap-5">
                            {[
                                { name: "UNGA", note: "General Assembly · Online" },
                                { name: "AIPPM", note: "All India · Political · Online" },
                            ].map((it) => (
                                <div
                                    key={it.name}
                                    className="holo-card holo-card-gold p-5 md:p-6 relative overflow-hidden"
                                    data-testid={`free-online-${it.name.toLowerCase()}`}
                                    style={{ minHeight: 200 }}
                                >
                                    <Globe2
                                        className="absolute -right-10 -bottom-10 text-[#D4AF37]/5"
                                        size={80}
                                    />
                                    <div className="relative z-[1] font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/45">
                                        {it.note}
                                    </div>
                                    <div className="relative z-[1] font-display text-xl xs:text-2xl md:text-4xl font-black mt-3 text-gradient-prime leading-none">
                                        {it.name}
                                    </div>
                                    <div className="relative z-[1] mt-5 md:mt-6 flex items-end justify-between">
                                        <div>
                                            <div className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] text-white/40 uppercase">
                                                DEL · FEE
                                            </div>
                                            <div className="font-display text-2xl md:text-3xl font-black text-[#D4AF37] mt-1 glow-text-gold">
                                                ₹0
                                            </div>
                                        </div>
                                        <span className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] text-[#FF3B30] atlas-blink">
                                            ◆ FREE
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeeStructure;
