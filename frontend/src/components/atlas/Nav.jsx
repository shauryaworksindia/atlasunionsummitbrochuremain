import React, { useEffect, useState } from "react";
import { ASSETS, LINKS } from "./constants";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
    { label: "OS", href: "#os" },
    { label: "Fees", href: "#fees" },
    { label: "Vaidya", href: "#vaidya" },
    { label: "Corps", href: "#corps" },
    { label: "Redline", href: "#redline" },
    { label: "Ecosystem", href: "#ecosystem" },
    { label: "Reveal", href: "#reveal" },
    { label: "Partners", href: "#partners" },
];

const Nav = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
                scrolled
                    ? "bg-[#090909]/85 backdrop-blur-xl border-b border-white/5"
                    : "bg-transparent"
            }`}
            data-testid="atlas-nav"
        >
            <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
                <a
                    href="#top"
                    className="flex items-center gap-3 group"
                    data-testid="nav-logo"
                >
                    <div className="relative w-9 h-9 md:w-10 md:h-10">
                        <img
                            src={ASSETS.logo}
                            alt="ATLAS"
                            className="w-full h-full rounded-full object-cover"
                            style={{
                                filter: "drop-shadow(0 0 12px rgba(161,0,255,0.55))",
                            }}
                        />
                        <span className="absolute inset-0 rounded-full ring-1 ring-[#A100FF]/40 group-hover:ring-[#00D1FF]/70 transition" />
                    </div>
                    <div className="leading-none">
                        <div className="font-display text-sm md:text-base font-extrabold tracking-tight">
                            ATLAS
                        </div>
                        <div className="font-mono text-[9px] tracking-[0.35em] text-white/45 uppercase">
                            UNION · 2026
                        </div>
                    </div>
                </a>

                <div className="hidden lg:flex items-center gap-7">
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            data-testid={`nav-link-${l.label.toLowerCase()}`}
                            className="font-mono text-[11px] tracking-[0.3em] uppercase text-white/55 hover:text-[#D4AF37] transition"
                        >
                            {l.label}
                        </a>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-3">
                    <a
                        href={LINKS.secretariat}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-atlas btn-atlas-ghost text-[11px] py-2.5 px-4"
                        data-testid="nav-secretariat-btn"
                    >
                        Secretariat
                    </a>
                    <a
                        href={LINKS.delegate}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-atlas btn-atlas-gold text-[11px] py-2.5 px-4"
                        data-testid="nav-apply-btn"
                    >
                        Apply ⚡
                    </a>
                </div>

                <button
                    className="lg:hidden md:hidden text-white p-2"
                    onClick={() => setOpen(!open)}
                    aria-label="menu"
                    data-testid="nav-mobile-toggle"
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div
                    className="md:hidden lg:hidden bg-[#090909]/95 backdrop-blur-xl border-t border-white/5"
                    data-testid="nav-mobile-menu"
                >
                    <div className="px-5 py-6 flex flex-col gap-4">
                        {NAV_LINKS.map((l) => (
                            <a
                                key={l.label}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                data-testid={`nav-link-${l.label.toLowerCase()}-mobile`}
                                className="font-mono text-xs tracking-[0.3em] uppercase text-white/70"
                            >
                                {l.label}
                            </a>
                        ))}
                        <div className="flex gap-3 pt-3">
                            <a
                                href={LINKS.secretariat}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-atlas btn-atlas-ghost text-[11px] py-2.5 px-4 flex-1 justify-center"
                            >
                                Secretariat
                            </a>
                            <a
                                href={LINKS.delegate}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-atlas btn-atlas-gold text-[11px] py-2.5 px-4 flex-1 justify-center"
                            >
                                Apply ⚡
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Nav;
