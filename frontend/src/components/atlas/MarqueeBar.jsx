import React from "react";
import { MarqueeStrip } from "./shared";

const MarqueeBar = () => (
    <MarqueeStrip
        speed={45}
        color="#D4AF37"
        items={[
            "ATLAS PROTOCOL ACTIVE",
            "DELHI CIRCUIT · 2026",
            "ONLINE EXPERIENCE FREE",
            "OPERATION REDLINE ENGAGED",
            "SELECTIVE INTAKE OPEN",
            "WHO · IRELAND · CYBER · F1",
            "MEDIA WARFARE PRESS LIVE",
        ]}
    />
);

export default MarqueeBar;
