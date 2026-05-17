import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoadingScreen from "@/components/atlas/LoadingScreen";
import Nav from "@/components/atlas/Nav";
import Hero from "@/components/atlas/Hero";
import MarqueeBar from "@/components/atlas/MarqueeBar";
import OperatingSystem from "@/components/atlas/OperatingSystem";
import FeeStructure from "@/components/atlas/FeeStructure";
import Subsidized from "@/components/atlas/Subsidized";
import ModernVaidya from "@/components/atlas/ModernVaidya";
import SimulationCorps from "@/components/atlas/SimulationCorps";
import OperationRedline from "@/components/atlas/OperationRedline";
import RedlineHQ from "@/components/atlas/RedlineHQ";
import EcosystemHighlights from "@/components/atlas/EcosystemHighlights";
import RevealSystem from "@/components/atlas/RevealSystem";
import Partners from "@/components/atlas/Partners";
import ExperienceZones from "@/components/atlas/ExperienceZones";
import FinalCTA from "@/components/atlas/FinalCTA";
import Footer from "@/components/atlas/Footer";
import {
    ScrollProgress,
    CursorGlow,
    ScrollMorphField,
} from "@/components/atlas/shared";

const AtlasHome = () => {
    return (
        <div
            className="relative min-h-screen text-[#F5F5F5] font-body"
            data-testid="atlas-home"
        >
            <LoadingScreen />
            <ScrollProgress />
            <CursorGlow />
            <ScrollMorphField />
            <Nav />
            <main>
                <Hero />
                <MarqueeBar />
                <OperatingSystem />
                <FeeStructure />
                <Subsidized />
                <ModernVaidya />
                <SimulationCorps />
                <OperationRedline />
                <RedlineHQ />
                <EcosystemHighlights />
                <RevealSystem />
                <Partners />
                <ExperienceZones />
                <FinalCTA />
            </main>
            <Footer />
        </div>
    );
};

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<AtlasHome />} />
                    <Route path="*" element={<AtlasHome />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
