"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles, Cpu, Award } from "lucide-react";

interface Partner {
  name: string;
  role: string;
  category: "SOFTWARE" | "HARDWARE" | "PATRON" | "CALIBRATION";
}

const partners: Partner[] = [
  { name: "ANSYS", role: "CFD Fluid Aerodynamics Sim", category: "SOFTWARE" },
  { name: "SOLIDWORKS", role: "3D CAD Solid Assembly", category: "SOFTWARE" },
  { name: "ALTIUM", role: "Electronic PCB Design Suite", category: "SOFTWARE" },
  { name: "IPG AUTOMOTIVE", role: "Vehicle Dynamics Telemetry", category: "SOFTWARE" },
  { name: "ÖHLINS RACING", role: "Pushrod Dampening Systems", category: "HARDWARE" },
  { name: "BREMBO", role: "Hydraulic Caliper Braking", category: "HARDWARE" },
  { name: "HOOSIER TIRES", role: "Soft-Compound Race Slicks", category: "HARDWARE" },
  { name: "MOTUL", role: "High-Temp Drivetrain Lube", category: "HARDWARE" },
  { name: "VIT CHENNAI", role: "Academic Sponsor & Patron", category: "PATRON" }
];

export default function Sponsors() {
  // Triple the list to ensure the marquee has plenty of width and scrolls infinitely without visual gaps
  const marqueeList = [...partners, ...partners, ...partners];

  return (
    <section id="sponsors" className="relative w-full py-24 bg-[#050505] overflow-hidden z-15 select-none border-b border-zinc-900">
      {/* Grid backdrops */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center items-center gap-2">
            <span className="h-[1px] w-12 bg-brand-orange" />
            <span className="hud-label text-brand-orange">POWERED BY INNOVATION PARTNERS</span>
            <span className="h-[1px] w-12 bg-brand-orange" />
          </div>
          
          <h2 className="text-2xl md:text-4xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
            TECHNICAL PARTNERS & SPONSORS
          </h2>
          
          <p className="text-zinc-550 text-xs md:text-sm max-w-lg mx-auto leading-relaxed font-sans">
            Collaborating with global engineering organizations providing advanced simulation suites, composite materials, and precision hardware.
          </p>
        </div>

        {/* Seamless Infinite Marquee with reflections */}
        <div className="relative w-full overflow-hidden py-6 border-t border-b border-zinc-900 bg-brand-charcoal/20 flex items-center">
          
          {/* Edge Blur Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

          {/* Marquee Track Loop */}
          <div className="flex gap-8 w-max animate-marquee hover:[animation-play-state:paused] transition-all">
            {marqueeList.map((partner, i) => (
              <div 
                key={i} 
                className="flex items-center gap-4 bg-brand-black border border-zinc-900 px-6 py-4 rounded-sm hover:border-brand-orange/40 hover:shadow-[0_0_20px_rgba(255,90,31,0.08)] transition-all duration-300 min-w-[240px] cursor-default group relative overflow-hidden"
              >
                {/* Premium Reflections highlights */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-brand-orange/0 group-hover:bg-brand-orange/60 transition-colors duration-300" />
                
                {/* Monochrome Emblem placeholder */}
                <div className="w-10 h-10 rounded-sm bg-zinc-950 flex items-center justify-center font-mono font-bold text-sm text-zinc-500 border border-zinc-900 group-hover:text-brand-orange group-hover:border-brand-orange/20 group-hover:bg-brand-orange/5 transition-all duration-300">
                  {partner.category === "SOFTWARE" ? (
                    <Cpu className="w-4 h-4" />
                  ) : partner.category === "HARDWARE" ? (
                    <Shield className="w-4 h-4" />
                  ) : partner.category === "PATRON" ? (
                    <Award className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                </div>
                
                <div className="space-y-0.5 select-none text-left">
                  <div className="text-sm font-extrabold font-heading text-zinc-400 group-hover:text-white transition-colors tracking-tight uppercase leading-none">
                    {partner.name}
                  </div>
                  <div className="text-[7.5px] font-mono text-zinc-600 group-hover:text-brand-orange/80 transition-colors pt-1">
                    {partner.role}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
