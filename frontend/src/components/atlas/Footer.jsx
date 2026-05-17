import React from "react";
import { ASSETS, LINKS } from "./constants";
import { Instagram, Mail, Twitter } from "lucide-react";

const Footer = () => {
    return (
        <footer
            className="relative border-t border-white/5 px-5 md:px-8 py-12 md:py-16 bg-[#070707]"
            data-testid="atlas-footer"
        >
            <div className="absolute inset-0 atlas-scanlines opacity-30" />
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid md:grid-cols-12 gap-10">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3 mb-5">
                            <img
                                src={ASSETS.logo}
                                alt="ATLAS"
                                className="w-12 h-12 rounded-full object-cover"
                                style={{
                                    filter:
                                        "drop-shadow(0 0 16px rgba(161,0,255,0.55))",
                                }}
                            />
                            <div>
                                <div className="font-display text-lg font-extrabold tracking-tight">
                                    ATLAS UNION
                                </div>
                                <div className="font-mono text-[9px] tracking-[0.35em] text-white/40 uppercase">
                                    SUMMIT · 2026 · DELHI
                                </div>
                            </div>
                        </div>
                        <p className="text-white/55 text-sm leading-relaxed max-w-sm">
                            A cinematic diplomacy universe — built for the
                            operators who think faster than the news cycle.
                        </p>
                        <div className="mt-5 font-mono text-[10px] tracking-[0.35em] text-[#D4AF37] uppercase">
                            ◆ This is Where It Begins.
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase mb-4">
                            Operations
                        </div>
                        <ul className="space-y-2 text-sm">
                            {[
                                ["Fee Structure", "#fees"],
                                ["Subsidized Access", "#access"],
                                ["Modern Vaidya", "#vaidya"],
                                ["Simulation Corps", "#corps"],
                                ["Operation Redline", "#redline"],
                                ["Redline HQ", "#hq"],
                            ].map(([l, h]) => (
                                <li key={l}>
                                    <a
                                        href={h}
                                        className="text-white/65 hover:text-[#D4AF37] transition"
                                    >
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase mb-4">
                            Engage
                        </div>
                        <div className="flex flex-col gap-3">
                            <a
                                href={LINKS.delegate}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-atlas btn-atlas-gold w-fit"
                                data-testid="footer-apply-btn"
                            >
                                ⚡ Apply as Delegate
                            </a>
                            <a
                                href={LINKS.secretariat}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-atlas btn-atlas-blue w-fit"
                                data-testid="footer-secretariat-btn"
                            >
                                ⚡ Join Secretariat
                            </a>
                        </div>

                        <div className="mt-6 flex items-center gap-3 text-white/55">
                            <a
                                href="mailto:summit@atlasunion.in"
                                className="w-10 h-10 grid place-items-center border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                                data-testid="footer-mail-link"
                                aria-label="email"
                            >
                                <Mail size={16} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 grid place-items-center border border-white/10 hover:border-[#A100FF] hover:text-[#A100FF] transition"
                                data-testid="footer-instagram-link"
                                aria-label="instagram"
                            >
                                <Instagram size={16} />
                            </a>
                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 grid place-items-center border border-white/10 hover:border-[#00D1FF] hover:text-[#00D1FF] transition"
                                data-testid="footer-twitter-link"
                                aria-label="x"
                            >
                                <Twitter size={16} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="atlas-divider my-10" />

                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-white/40">
                    <span>© 2026 Atlas Union — All Operations Reserved</span>
                    <span>
                        Built for India’s next-generation youth ecosystem · v2026.1 · status:
                        <span className="text-[#FF3B30] ml-2 atlas-blink">LIVE</span>
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
