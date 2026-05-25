"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Divisions from "@/components/Divisions";
import FocusPanels from "@/components/FocusPanels";
import Machine from "@/components/Machine";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import Sponsors from "@/components/Sponsors";
import Recruitment from "@/components/Recruitment";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <main className="min-h-screen w-full flex flex-col bg-[#050505] relative overflow-hidden">
      
      {/* 1. Cinematic Startup Preloader */}
      <Preloader onComplete={() => setIsLoaded(true)} />

      {/* 2. Main Dashboard (Fades in dynamically after boot launch sequence) */}
      <AnimatePresence>
        {isLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full flex flex-col relative"
          >
            {/* HUD Viewport indicators */}
            <div className="fixed top-4 left-4 z-50 pointer-events-none hidden lg:block">
              <div className="font-mono text-[7px] text-zinc-600 tracking-widest uppercase">
                VIT CHENNAI // SH_SYSTEM_V4.2
              </div>
            </div>
            
            <div className="fixed top-4 right-4 z-50 pointer-events-none hidden lg:block">
              <div className="font-mono text-[7px] text-zinc-650 tracking-widest uppercase flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-pulse shadow-[0_0_8px_#FF5A1F]" />
                <span>TELEMETRY STABLE</span>
              </div>
            </div>

            {/* Floating Glass Dock Navbar */}
            <Navbar />

            {/* Core Cinematic Motorsport Sections */}
            <Hero />
            
            <Stats />

            <Divisions />
            
            {/* Subsystem Focus command panels */}
            <section className="relative w-full py-16 bg-[#050505] border-b border-zinc-900 select-none">
              <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-8">
                <div className="border-b border-zinc-850 pb-4">
                  <div className="hud-label text-brand-orange text-[9px] font-bold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-ping" />
                    <span>CORE TEAM FOCUS // SYSTEM ANALYSIS</span>
                  </div>
                </div>
                <FocusPanels />
              </div>
            </section>

            <Machine />
            
            <Timeline />
            
            <Gallery />
            
            <Sponsors />
            
            <Recruitment />
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
