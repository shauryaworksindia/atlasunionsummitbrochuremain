import React, { useEffect, useRef, useState } from "react";

/* ---------- useReveal: IntersectionObserver-based scroll reveal ---------- */
export const useReveal = () => {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("in");
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
        );
        const nodes = el.querySelectorAll(".reveal");
        nodes.forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, []);
    return ref;
};

/* ---------- Particle field ---------- */
export const Particles = ({ count = 40, color = "#00D1FF" }) => {
    const dots = Array.from({ length: count });
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
            data-testid="atlas-particles"
        >
            {dots.map((_, i) => {
                const left = (i * 73) % 100;
                const top = (i * 47) % 100;
                const size = (i % 5) * 0.6 + 1.2;
                const delay = (i % 9) * 0.4;
                const dur = 3 + (i % 6);
                return (
                    <span
                        key={i}
                        className="absolute rounded-full atlas-spark"
                        style={{
                            left: `${left}%`,
                            top: `${top}%`,
                            width: `${size}px`,
                            height: `${size}px`,
                            background: color,
                            boxShadow: `0 0 ${size * 4}px ${color}`,
                            animationDelay: `${delay}s`,
                            animationDuration: `${dur}s`,
                            opacity: 0.6,
                        }}
                    />
                );
            })}
        </div>
    );
};

/* ---------- Tactical stamp ---------- */
export const Stamp = ({ children, color = "#00D1FF", testid }) => (
    <span
        className="tactical-stamp"
        style={{ color }}
        data-testid={testid}
    >
        <span
            className="inline-block w-1.5 h-1.5 rounded-full atlas-blink"
            style={{ background: color }}
        />
        {children}
    </span>
);

/* ---------- Section header ---------- */
export const SectionHeader = ({ index, tag, title, subtitle, color = "#D4AF37", align = "left" }) => (
    <div
        className={`reveal mb-10 md:mb-16 ${align === "center" ? "text-center" : ""}`}
    >
        <div
            className={`flex items-center gap-3 font-mono text-[10px] md:text-[11px] tracking-[0.3em] uppercase mb-5 ${align === "center" ? "justify-center" : ""}`}
        >
            <span
                className="px-2 py-1 border"
                style={{ color, borderColor: color }}
                data-testid={`section-index-${index}`}
            >
                {index}
            </span>
            <span className="text-white/55">{tag}</span>
        </div>
        <h2 className="font-display text-[34px] xs:text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight md:tracking-tighter leading-[0.95]">
            {title}
        </h2>
        {subtitle && (
            <p
                className={`mt-5 text-white/70 max-w-2xl text-[15px] md:text-lg leading-relaxed ${align === "center" ? "mx-auto" : ""}`}
            >
                {subtitle}
            </p>
        )}
    </div>
);

/* ---------- Marquee strip ---------- */
export const MarqueeStrip = ({ items, color = "#D4AF37", speed = 40 }) => {
    const repeated = [...items, ...items, ...items, ...items];
    return (
        <div className="relative overflow-hidden border-y border-white/5 bg-black/40">
            <div
                className="flex whitespace-nowrap atlas-marquee-track py-3 md:py-4 font-mono text-[10px] md:text-xs tracking-[0.3em] md:tracking-[0.35em] uppercase"
                style={{ animationDuration: `${speed}s` }}
            >
                {repeated.map((it, i) => (
                    <span
                        key={i}
                        className="mx-6 md:mx-8 inline-flex items-center gap-3"
                    >
                        <span style={{ color }}>◆</span>
                        <span className="text-white/75">{it}</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

/* ---------- HUD frame wrapper ---------- */
export const HudFrame = ({ children, color = "#00D1FF", className = "", testid }) => (
    <div
        className={`relative ${className}`}
        style={{ color }}
        data-testid={testid}
    >
        <span
            className="absolute top-0 left-0 w-5 h-5 border-t border-l"
            style={{ borderColor: color }}
        />
        <span
            className="absolute top-0 right-0 w-5 h-5 border-t border-r"
            style={{ borderColor: color }}
        />
        <span
            className="absolute bottom-0 left-0 w-5 h-5 border-b border-l"
            style={{ borderColor: color }}
        />
        <span
            className="absolute bottom-0 right-0 w-5 h-5 border-b border-r"
            style={{ borderColor: color }}
        />
        <div className="text-white">{children}</div>
    </div>
);

/* ---------- Cursor location/timestamp string ---------- */
export const LiveStamp = () => {
    const [time, setTime] = useState("");
    useEffect(() => {
        const tick = () => {
            const d = new Date();
            const hh = String(d.getUTCHours()).padStart(2, "0");
            const mm = String(d.getUTCMinutes()).padStart(2, "0");
            const ss = String(d.getUTCSeconds()).padStart(2, "0");
            setTime(`${hh}:${mm}:${ss} UTC`);
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <span
            className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase"
            data-testid="live-stamp"
        >
            ⊹ {time} · DELHI CIRCUIT
        </span>
    );
};

/* ---------- Scroll progress bar ---------- */
export const ScrollProgress = () => {
    const barRef = useRef(null);
    useEffect(() => {
        const onScroll = () => {
            const h = document.documentElement;
            const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
            if (barRef.current) barRef.current.style.width = `${pct}%`;
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (
        <div
            ref={barRef}
            className="scroll-progress"
            data-testid="scroll-progress"
            aria-hidden
        />
    );
};

/* ---------- Cursor glow (desktop only, ignored on touch) ---------- */
export const CursorGlow = () => {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const hover =
            window.matchMedia &&
            window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!hover) return;
        const onMove = (e) => {
            el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            el.classList.add("active");
        };
        const onLeave = () => el.classList.remove("active");
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerleave", onLeave);
        return () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerleave", onLeave);
        };
    }, []);
    return <div ref={ref} className="cursor-glow" aria-hidden />;
};

/* ---------- Mobile character backdrop (legacy, kept for fallback) ---------- */
export const CharacterBackdrop = ({
    src,
    glowClass = "glow-purple",
    position = "right",
    opacity = 0.5,
    className = "",
}) => {
    const positionStyles = {
        right: { right: "-25%", top: 0, height: "100%" },
        left: { left: "-25%", top: 0, height: "100%" },
        center: { left: "50%", top: 0, height: "100%", transform: "translateX(-50%)" },
    };
    return (
        <div className={`char-backdrop md:hidden ${className}`} aria-hidden>
            <img
                src={src}
                alt=""
                className={`${glowClass}`}
                style={{ ...positionStyles[position], opacity }}
            />
        </div>
    );
};

/* ---------- Hologram frame — projection of a character ---------- */
export const HologramFrame = ({
    src,
    tint = "blue",
    tag = "PROJECTION",
    id = "AU-26",
    status = "STREAMING",
    className = "",
    glowClass = "",
    testid,
    children,
}) => (
    <div
        className={`holo-frame tint-${tint} ${className}`}
        data-testid={testid}
    >
        <img src={src} alt="" className={glowClass} />
        <span className="holo-corner tl" />
        <span className="holo-corner tr" />
        <span className="holo-corner bl" />
        <span className="holo-corner br" />
        <span className="holo-tag">◆ {tag}</span>
        <span className="holo-id">{id}</span>
        <span className="holo-status">{status}</span>
        {children}
    </div>
);

/* ---------- 3D rotating cube ---------- */
export const Cube = ({ size = 80, tint = "cyan", className = "", style = {} }) => (
    <div
        className={`cube-scene cube-float ${className}`}
        style={{ width: size, height: size, ...style }}
        aria-hidden
    >
        <div className={`cube tint-${tint}`}>
            <span className="face front" />
            <span className="face back" />
            <span className="face right" />
            <span className="face left" />
            <span className="face top" />
            <span className="face bottom" />
        </div>
    </div>
);

/* ---------- Cluster of floating cubes ---------- */
export const CubeCluster = ({ cubes }) => (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {cubes.map((c, i) => (
            <Cube
                key={i}
                size={c.size || 60}
                tint={c.tint || "cyan"}
                style={{
                    top: c.top,
                    left: c.left,
                    right: c.right,
                    bottom: c.bottom,
                    animationDelay: `${c.delay || 0}s`,
                    opacity: c.opacity ?? 0.65,
                }}
            />
        ))}
    </div>
);

/* ---------- Scroll-driven cube morph field (fixed background) ----------
   A single rAF-throttled scroll listener writes --scroll (0..1) to :root.
   Each cube's transform is pure CSS calc() => GPU compositor only.
   IntersectionObserver retints the field per active section. */
const SECTION_TINTS = [
    { id: "top", tint: "purple" },
    { id: "os", tint: "cyan" },
    { id: "fees", tint: "gold" },
    { id: "access", tint: "gold" },
    { id: "vaidya", tint: "cyan" },
    { id: "corps", tint: "cyan" },
    { id: "redline", tint: "red" },
    { id: "hq", tint: "gold" },
    { id: "ecosystem", tint: "purple" },
    { id: "reveal", tint: "purple" },
    { id: "partners", tint: "purple" },
    { id: "zones", tint: "cyan" },
];

export const ScrollMorphField = () => {
    const [tint, setTint] = useState("purple");
    useEffect(() => {
        let raf = null;
        const tick = () => {
            const h = document.documentElement;
            const denom = h.scrollHeight - h.clientHeight;
            const p = denom > 0 ? h.scrollTop / denom : 0;
            document.documentElement.style.setProperty("--scroll", p.toFixed(4));
            raf = null;
        };
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(tick);
        };
        tick();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) {
                    const t = SECTION_TINTS.find((s) => s.id === visible.target.id)?.tint;
                    if (t) setTint(t);
                }
            },
            { threshold: [0.25, 0.5, 0.75] },
        );
        SECTION_TINTS.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, []);

    return (
        <div
            className={`scroll-morph-field tint-${tint}`}
            data-testid="scroll-morph-field"
            aria-hidden
        >
            {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className={`morph-cube morph-cube-${i + 1}`}>
                    <span className="mface front" />
                    <span className="mface back" />
                    <span className="mface left" />
                    <span className="mface right" />
                    <span className="mface top" />
                    <span className="mface bottom" />
                </div>
            ))}
        </div>
    );
};
