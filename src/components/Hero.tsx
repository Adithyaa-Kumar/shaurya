"use client";

import { motion } from "framer-motion";
import ThreeCarConfigurator from "./ThreeCarConfigurator";
import { ArrowRight, Cpu, Zap, Activity } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050505] flex flex-col justify-between overflow-hidden z-10 select-none">
      
      {/* Sci-Fi Blueprint Grids */}
      <div className="absolute inset-0 tech-grid pointer-events-none z-0 opacity-40 animate-grid-pan" />
      
      {/* Orange Ambient Volumetric Backlight */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-brand-orange/10 to-transparent blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-tr from-brand-orange/5 to-transparent blur-[180px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="relative w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-40">
        <div className="flex items-center gap-3">
          <div className="text-brand-orange font-mono font-bold tracking-tighter text-2xl flex items-center gap-1 text-glow-orange">
            S<span className="text-white">HAURYA</span>
          </div>
          <div className="h-4 w-[1px] bg-zinc-800" />
          <div className="hud-label text-[9px] text-zinc-500 font-semibold tracking-[0.25em] pt-1">RACING</div>
        </div>

        <div className="hidden md:flex items-center gap-2 font-mono text-[8px] text-zinc-550 border border-zinc-900 bg-brand-charcoal/50 px-4 py-2 rounded-sm">
          <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-brand-orange animate-pulse" /> SIMULATION MODULE: ACTIVE</span>
          <span className="text-zinc-800">|</span>
          <span>VIT CHENNAI CORE</span>
        </div>
      </header>

      {/* Main Command Dashboard Layout */}
      <div className="relative w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-grow z-25 py-12">
        
        {/* LEFT COLUMN: Huge Aggressive Typography & Telemetry */}
        <div className="lg:col-span-5 space-y-6 pointer-events-auto">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-brand-orange animate-pulse rounded-full" />
            <div className="hud-label text-[10px] text-zinc-400">VIT CHENNAI FORMULA RACING</div>
          </div>

          <div className="space-y-1.5 overflow-hidden">
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white font-heading uppercase leading-[0.9]"
            >
              ENGINEERING <br />
              <span className="text-brand-orange text-glow-orange">SPEED.</span>
            </motion.h1>
            
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-md md:text-lg font-bold font-heading text-zinc-350 tracking-wide border-l-2 border-brand-orange pl-3 py-1 uppercase flex items-center gap-2"
            >
              <span className="text-brand-orange font-light">|</span> BUILT FOR THE FUTURE OF MOTORSPORT
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-zinc-400 text-xs md:text-sm leading-relaxed"
          >
            Global motorsport engineering organization pushing the boundaries of Formula Student innovation. Advanced aerodynamics, precision suspension dynamics, and elite performance integration on the world stage.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap gap-4 pt-4 font-mono"
          >
            <button
              onClick={() => handleScrollTo("machine")}
              className="px-6 py-3 bg-brand-orange hover:bg-[#E64F17] text-white text-[11px] font-bold tracking-widest flex items-center gap-2 cursor-pointer shadow-[0_4px_25px_rgba(255,90,31,0.3)] hover:shadow-[0_4px_30px_rgba(255,90,31,0.5)] transition-all duration-300 rounded-sm group hover:-translate-y-0.5 light-sweep font-semibold"
            >
              EXPLORE THE MACHINE <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo("divisions")}
              className="px-6 py-3 border border-brand-orange/50 hover:border-brand-orange bg-[#050505] text-white text-[11px] font-bold tracking-widest flex items-center gap-2 cursor-pointer hover:shadow-[0_0_15px_rgba(255,90,31,0.15)] transition-all duration-300 rounded-sm hover:-translate-y-0.5 light-sweep"
            >
              DISCOVER ENGINEERING
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Cinematic 3D WebGL Configurator with Technical Frames */}
        <div className="lg:col-span-7 h-[420px] md:h-[500px] relative border border-zinc-900 bg-brand-charcoal/30 rounded-sm hud-corners overflow-hidden group">
          {/* Telemetry frame indicators */}
          <div className="absolute top-4 left-4 z-30 font-mono text-[8px] text-zinc-550 flex items-center gap-1.5 pointer-events-none">
            <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-ping" />
            <span>SYS_VIEWPORT: SR26_DIGITAL_TWIN.OBJ</span>
          </div>
          
          <div className="absolute top-4 right-4 z-30 font-mono text-[8px] text-brand-orange flex items-center gap-1.5 pointer-events-none font-bold">
            <span>SYS_STATUS: OPTIMAL 98%</span>
          </div>

          <div className="w-full h-full">
            <ThreeCarConfigurator activeMachineId="sr26" />
          </div>
        </div>

      </div>

      {/* Cinematic scroll indicator coordinates bar */}
      <div className="relative w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center z-20 text-[9px] font-mono text-zinc-550 border-t border-zinc-950">
        <div className="flex items-center gap-2">
          <span>LATITUDE: 12.8406° N</span>
          <span className="text-zinc-800">|</span>
          <span>LONGITUDE: 80.1534° E</span>
        </div>
        
        <div className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => handleScrollTo("stats")}>
          <span className="tracking-widest uppercase text-zinc-400 hover:text-brand-orange transition-colors">SCROLL FOR TELEMETRY</span>
          <motion.div 
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-[1px] h-6 bg-brand-orange mt-1 shadow-[0_0_8px_#FF5A1F]"
          />
        </div>

        <div>
          <span>VIT CHENNAI CAMPUS</span>
        </div>
      </div>
    </div>
  );
}
