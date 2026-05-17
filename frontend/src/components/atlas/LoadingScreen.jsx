import React, { useEffect, useState } from "react";
import { ASSETS } from "./constants";

const LoadingScreen = () => {
    const [hidden, setHidden] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setHidden(true), 3000);
        return () => clearTimeout(t);
    }, []);

    if (hidden) return null;
    return (
        <div
            className="fixed inset-0 z-[100] bg-[#050505] atlas-loader-fadeout flex items-center justify-center overflow-hidden"
            data-testid="atlas-loading-screen"
        >
            {/* grid + scanlines */}
            <div className="absolute inset-0 atlas-grid opacity-40" />
            <div className="absolute inset-0 atlas-scanlines" />
            <div className="absolute inset-0 atlas-vignette" />

            {/* center logo */}
            <div className="relative z-10 flex flex-col items-center gap-8 px-6">
                <div className="relative">
                    {/* rotating ring */}
                    <div
                        className="absolute -inset-12 rounded-full border border-[#A100FF]/30 atlas-orbit"
                        style={{ animationDuration: "12s" }}
                    >
                        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 bg-[#A100FF] rounded-full shadow-[0_0_15px_#A100FF]" />
                    </div>
                    <div
                        className="absolute -inset-20 rounded-full border border-[#00D1FF]/20 atlas-orbit"
                        style={{ animationDuration: "20s", animationDirection: "reverse" }}
                    >
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-2 h-2 bg-[#00D1FF] rounded-full shadow-[0_0_15px_#00D1FF]" />
                    </div>
                    <img
                        src={ASSETS.logo}
                        alt="ATLAS"
                        className="w-44 h-44 sm:w-56 sm:h-56 rounded-full object-cover"
                        style={{
                            filter: "drop-shadow(0 0 40px rgba(161,0,255,0.7)) drop-shadow(0 0 80px rgba(0,209,255,0.4))",
                        }}
                    />
                </div>

                <div className="text-center space-y-3">
                    <div className="font-mono text-[10px] tracking-[0.45em] text-[#00D1FF] atlas-blink uppercase">
                        ◆ Initializing Atlas Protocol
                    </div>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                        <span className="text-gradient-prime">ATLAS UNION SUMMIT 2026</span>
                    </h1>
                </div>

                <div className="w-64 sm:w-80 h-[2px] bg-white/10 overflow-hidden">
                    <div
                        className="h-full atlas-loader-bar"
                        style={{
                            background:
                                "linear-gradient(90deg,#D4AF37,#A100FF,#00D1FF)",
                        }}
                    />
                </div>
                <div className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                    LOADING · CIRCUIT · DELHI · 2026
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;
