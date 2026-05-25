"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Compass, Flag, Shield, Zap, ChevronLeft, ChevronRight } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  tag: string;
  icon: any;
  desc: string;
  achievements: string[];
  specs: { label: string; value: string }[];
}

const timelineData: TimelineEvent[] = [
  {
    year: "2017",
    title: "THE GENESIS",
    tag: "Chassis Foundation",
    icon: Shield,
    desc: "Inception of Shaurya Racing at VIT Chennai. A highly passionate group of student engineers integrates to design their first steel spaceframe combustion racecar.",
    achievements: [
      "Secured Top 10 in Design Audits",
      "Successfully fabricated spaceframe chassis v1.0",
    ],
    specs: [
      { label: "ENGINE", value: "KTM 390 Duke" },
      { label: "CHASSIS", value: "Steel Spaceframe" },
      { label: "MASS", value: "225 kg" }
    ],
  },
  {
    year: "2019",
    title: "ELECTRIC EVOLUTION",
    tag: "Tractive Battery transition",
    icon: Zap,
    desc: "Pioneering the future of clean motorsport. The team makes a bold, forward-thinking transition from combustion to high-voltage electric powertrain cells.",
    achievements: [
      "First fully functional electric powertrain prototype",
      "Custom Li-ion battery pack engineered",
    ],
    specs: [
      { label: "BATTERY", value: "300V Li-Ion" },
      { label: "MOTOR", value: "Single Emrax 188" },
      { label: "MASS", value: "210 kg" }
    ],
  },
  {
    year: "2022",
    title: "THE MONOCOQUE ERA",
    tag: "Carbon Fiber sandwich structures",
    icon: Compass,
    desc: "Achieved the pinnacle of structural composite engineering. Designed and manufactured the team's first prepreg carbon fiber monocoque sandwich structure.",
    achievements: [
      "Shed 35 kg of chassis weight",
      "Torsional stiffness increased by 200%",
    ],
    specs: [
      { label: "CHASSIS", value: "Prepreg Carbon Monocoque" },
      { label: "VOLTAGE", value: "400 V Tractive" },
      { label: "MASS", value: "192 kg" }
    ],
  },
  {
    year: "2024",
    title: "NATIONAL DOMINANCE",
    tag: "Podium finishes & trophies",
    icon: Award,
    desc: "Breaking track records at national Formula Student challenges. Dominated dynamic skidpads, acceleration tests, and static engineering design evaluations.",
    achievements: [
      "National Podium in Engineering Design",
      "1st Rank in Skidpad & Acceleration parameters",
    ],
    specs: [
      { label: "ACCELERATION", value: "3.2s (0-100)" },
      { label: "AERO DOWNFORCE", value: "1200 N" },
      { label: "PEAK POWER", value: "100 kW" }
    ],
  },
  {
    year: "2026",
    title: "AGNIRATH EMERGENCE",
    tag: "Torque Vectoring & Active Aero",
    icon: Flag,
    desc: "Introducing our ultimate racing weapon, the SR-26 'Agnirath'. Fully integrated four-wheel independent drive, torque-vectoring computer networks, and full active aerodynamic DRS.",
    achievements: [
      "Torque vectoring stability algorithms deployed",
      "3D Topological suspension elements",
    ],
    specs: [
      { label: "0-100 KM/H", value: "2.9 seconds" },
      { label: "PEAK OUTPUT", value: "175 HP" },
      { label: "CHASSIS MASS", value: "24.5 kg" }
    ],
  },
];

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(4); // default to 2026

  const handleNext = () => {
    setActiveIndex((prev) => (prev < timelineData.length - 1 ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const activeEvent = timelineData[activeIndex];
  const Icon = activeEvent.icon;

  return (
    <section id="timeline" className="relative w-full py-24 bg-[#050505] overflow-hidden z-15 border-b border-zinc-900 select-none">
      {/* Sci-Fi Blueprint grid backdrop */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-805 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="hud-label text-brand-orange">ENGINEERING EVOLUTION // HISTORIC PROGRESSION</span>
              <span className="h-[1px] w-12 bg-brand-orange" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
              Evolution of Engineering Excellence
            </h2>
          </div>
          <div className="font-mono text-[10px] text-zinc-500 max-w-xs leading-relaxed">
            Our historical timeline. A progression of compounding design improvements, transitioning from raw steel grids to high-end carbon active drives.
          </div>
        </div>

        {/* Horizontal Navigation rail at top */}
        <div className="flex justify-between items-center border border-zinc-900 bg-brand-charcoal/30 p-4 rounded-sm">
          <div className="flex gap-4 md:gap-8 overflow-x-auto scrollbar-none py-1">
            {timelineData.map((event, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={event.year}
                  onClick={() => setActiveIndex(idx)}
                  className={`font-heading text-lg md:text-3xl font-extrabold cursor-pointer transition-all duration-300 ${
                    isActive 
                      ? "text-brand-orange text-glow-orange scale-110" 
                      : "text-zinc-650 hover:text-zinc-400"
                  }`}
                >
                  {event.year}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="p-2 border border-zinc-900 bg-[#050505] text-zinc-500 hover:text-brand-orange hover:border-brand-orange/30 disabled:opacity-30 disabled:pointer-events-none transition-all rounded-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={activeIndex === timelineData.length - 1}
              className="p-2 border border-zinc-900 bg-[#050505] text-zinc-500 hover:text-brand-orange hover:border-brand-orange/30 disabled:opacity-30 disabled:pointer-events-none transition-all rounded-sm cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Glowing Orange Race Circuit Track Simulation */}
        <div className="relative h-3 w-full bg-zinc-900/60 rounded-full border border-zinc-950 overflow-hidden shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(activeIndex / (timelineData.length - 1)) * 100}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-brand-orange shadow-[0_0_12px_#FF5A1F]"
          />
          {/* Milestone dots */}
          {timelineData.map((_, idx) => {
            const left = `${(idx / (timelineData.length - 1)) * 100}%`;
            return (
              <div
                key={idx}
                style={{ left }}
                className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 ${
                  idx <= activeIndex 
                    ? "bg-brand-orange border-brand-orange shadow-[0_0_8px_#FF5A1F] scale-110" 
                    : "bg-[#050505] border-zinc-800"
                }`}
              />
            );
          })}
        </div>

        {/* Slide-out details of Active Milestone */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Info Column (Col-7) */}
          <div className="lg:col-span-7 border border-zinc-900 bg-brand-charcoal/60 p-8 rounded-sm hud-corners min-h-[380px] flex flex-col justify-between space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.year}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-2 text-brand-orange font-mono text-[10px] font-bold tracking-widest">
                  <Icon className="w-4 h-4 animate-pulse" />
                  <span>{activeEvent.tag.toUpperCase()}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl md:text-4xl font-extrabold font-heading text-white tracking-tight">
                    {activeEvent.title}
                  </h3>
                  <div className="font-mono text-[9px] text-zinc-550">FS_MILESTONE: {activeEvent.year}_STABLE</div>
                </div>

                <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                  {activeEvent.desc}
                </p>

                <div className="space-y-2 pt-2 border-t border-zinc-900">
                  <div className="hud-label text-[8px] text-zinc-650">ACHIEVED TARGETS</div>
                  <div className="space-y-1.5">
                    {activeEvent.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[10px] font-mono text-zinc-300">
                        <span className="text-brand-orange font-bold">✓</span>
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-zinc-900 flex justify-between items-center text-[9px] font-mono text-zinc-650">
              <span>ACTIVE YEAR: {activeEvent.year}</span>
              <span>CALIBRATED // ESTABLISHED</span>
            </div>
          </div>

          {/* Specs Sheet Column (Col-5) */}
          <div className="lg:col-span-5 border border-zinc-900 bg-[#070707] p-8 rounded-sm hud-corners min-h-[380px] space-y-6 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-4 left-4 font-mono text-[8px] text-zinc-650">
              CAD_PARAMS_V{activeEvent.year}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.year}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 pt-4"
              >
                <div className="hud-label text-[8px] text-zinc-500 border-b border-zinc-900 pb-1.5">VEHICLE PROFILE SHEET</div>
                
                <div className="space-y-3 font-mono">
                  {activeEvent.specs.map((spec, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="hud-label text-[7px] text-zinc-550">{spec.label}</div>
                      <div className="text-sm font-semibold text-white font-mono">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Fake blueprint decorative overlay inside stats card */}
            <div className="w-full bg-[#050505] h-20 border border-zinc-900 rounded-sm p-3 flex flex-col justify-between font-mono text-[7px] text-zinc-650 relative overflow-hidden">
              <div className="flex justify-between">
                <span>SIMULATED_LOAD_INDEX</span>
                <span className="text-brand-orange animate-pulse">REC ●</span>
              </div>
              <svg className="absolute inset-x-0 bottom-0 h-10 w-full text-brand-orange/15" viewBox="0 0 100 50" preserveAspectRatio="none">
                <path d="M0,25 C20,10 40,5 60,35 C80,12 90,32 100,5 L100,50 L0,50 Z" fill="currentColor" stroke="rgba(255,90,31,0.4)" strokeWidth="1" />
              </svg>
              <div className="flex justify-between z-10">
                <span>INDEX_SYS: ENG_V{activeEvent.year}</span>
                <span>STATUS: OPTIMAL</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
