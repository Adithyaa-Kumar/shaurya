"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Layers, Zap, Wind, Cpu, Settings, Activity, Shield, RotateCw 
} from "lucide-react";

interface Subsystem {
  id: string;
  name: string;
  icon: any;
  title: string;
  desc: string;
  specs: { label: string; value: string; isOrange?: boolean }[];
  diagramLabel: string;
}

const subsystems: Subsystem[] = [
  {
    id: "chassis",
    name: "MONOCOQUE CHASSIS",
    icon: Layers,
    title: "CARBON FIBER MONOCOQUE",
    desc: "A sandwich-structured carbon-fiber monocoque chassis utilizing honeycomb cores. Optimized using finite element analysis (FEA) to provide maximum torsional rigidity at minimal mass.",
    specs: [
      { label: "MATERIAL", value: "Prepreg Carbon Fiber / Nomex", isOrange: true },
      { label: "TORSIONAL RIGIDITY", value: "2450 Nm/degree" },
      { label: "CHASSIS WEIGHT", value: "24.5 kg" },
      { label: "CRASH IMPACT STRUCTURE", value: "Topological honeycomb", isOrange: true },
      { label: "MANUFACTURING", value: "Autoclave Cured" }
    ],
    diagramLabel: "CAD_MODEL_SR26_CHASSIS.OBJ"
  },
  {
    id: "powertrain",
    name: "ACCUMULATOR POWERTRAIN",
    icon: Zap,
    title: "TRACTIVE ACCUMULATOR CELL PACK",
    desc: "Custom-built 600V liquid-cooled battery pack utilizing high-energy-density Li-ion NMC cells. Integrated with an active thermal management circuit and planetary hub transmission gearing.",
    specs: [
      { label: "CELL CHEMISTRY", value: "Lithium NMC High-Drain", isOrange: true },
      { label: "TOTAL CAPACITY", value: "8.2 kWh" },
      { label: "PEAK OUTPUT", value: "175 HP / 130 kW" },
      { label: "MAX VOLTAGE", value: "588 V DC", isOrange: true },
      { label: "TRANSMISSION", value: "Planetary Hub 4.5:1" }
    ],
    diagramLabel: "CAD_MODEL_SR26_POWERTRAIN.OBJ"
  },
  {
    id: "aerodynamics",
    name: "AERODYNAMICS",
    icon: Wind,
    title: "GROUND EFFECT DIFFUSER & WINGS",
    desc: "CFD-optimized carbon composite aerodynamic package. Houses front multi-element spoilers, sidepod flow controllers, and a rear active DRS wing profile generating substantial cornering grip.",
    specs: [
      { label: "DRAG COEFFICIENT", value: "0.38 Cd", isOrange: true },
      { label: "PEAK DOWNFORCE", value: "2000 N @ 100 km/h" },
      { label: "ACTIVE DRS RESPONSE", value: "150 ms actuation" },
      { label: "DIFFUSER STRUCTURE", value: "Contoured Venturi Underbody", isOrange: true },
      { label: "MATERIAL", value: "Carbon Fiber Epoxy Hybrid" }
    ],
    diagramLabel: "CAD_MODEL_SR26_AERO.OBJ"
  },
  {
    id: "electronics",
    name: "ELECTRONICS & ECU",
    icon: Cpu,
    title: "DUAL-CORE TELEMETRY ECU",
    desc: "Custom multi-layer circuit board managing real-time electronic controls. Integrates active traction vectoring control loops, battery BMS diagnostics, and high-frequency wireless LoRa telemetry.",
    specs: [
      { label: "MICROCONTROLLER", value: "ARM Cortex-M7 Dual-Core", isOrange: true },
      { label: "CAN-BUS DATARATE", value: "1.0 Mbps Redundant" },
      { label: "TELEMETRY RANGE", value: "3.2 km Active LoRa" },
      { label: "SENSOR LOGGING", value: "96 Channels @ 1000Hz", isOrange: true },
      { label: "FAILSAFE RESPONSE", value: "2.5 ms Redundant Cutoff" }
    ],
    diagramLabel: "CAD_MODEL_SR26_ELECTRONICS.OBJ"
  }
];

export default function FocusPanels() {
  const [activeSubsystemId, setActiveSubsystemId] = useState<string>("chassis");
  const [viewMode, setViewMode] = useState<"side" | "top">("side");
  
  // Real-time telemetry simulators
  const [telemetry, setTelemetry] = useState({
    brakeTemp: 482,
    tirePressure: { fl: 12.6, fr: 12.8, rl: 13.2, rr: 13.5 },
    coolingStatus: [true, true, true, true, true, false],
    latency: 3.1
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetry(prev => ({
        brakeTemp: Math.floor(478 + Math.random() * 9),
        tirePressure: {
          fl: parseFloat((12.5 + Math.random() * 0.2).toFixed(1)),
          fr: parseFloat((12.7 + Math.random() * 0.2).toFixed(1)),
          rl: parseFloat((13.1 + Math.random() * 0.2).toFixed(1)),
          rr: parseFloat((13.4 + Math.random() * 0.2).toFixed(1)),
        },
        coolingStatus: Array.from({ length: 6 }, (_, i) => i < 5 ? Math.random() > 0.05 : Math.random() > 0.6),
        latency: parseFloat((3.0 + Math.random() * 0.2).toFixed(1))
      }));
    }, 800);

    return () => clearInterval(timer);
  }, []);

  const activeSub = subsystems.find(s => s.id === activeSubsystemId) || subsystems[0];

  return (
    <div className="w-full flex flex-col bg-[#050505] select-none space-y-8 font-mono">
      
      {/* 1. TOP STATS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {[
          { label: "0 → 100 KM/H", val: "2.9s", note: "Launch Controlled" },
          { label: "TOTAL WEIGHT", val: "185 kg", note: "Carbon Layup" },
          { label: "PEAK OUTPUT", val: "175 HP", note: "Dual Electric Drive" },
          { label: "LATERAL G-FORCE", val: "2.4 G", note: "Ground Effect Aero" }
        ].map((stat, i) => (
          <div key={i} className="border border-zinc-900 bg-brand-charcoal/60 p-4 rounded-sm relative hud-corners flex flex-col justify-center">
            <div className="text-[8px] text-zinc-550 uppercase tracking-widest">{stat.label}</div>
            <div className="text-2xl md:text-3xl font-extrabold text-white font-heading mt-1 italic tracking-tight">{stat.val}</div>
            <div className="text-[8px] text-brand-orange mt-0.5 tracking-wider">{stat.note}</div>
          </div>
        ))}
      </div>

      {/* 2. SPLIT INTERACTIVE AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
        
        {/* LEFT COLUMN: Subsystem Spec Sheet (Col-5) */}
        <div className="lg:col-span-5 border border-zinc-900 bg-brand-charcoal/50 p-6 md:p-8 rounded-sm hud-corners flex flex-col justify-between min-h-[440px] space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-orange text-[9px] font-bold tracking-widest">
              <activeSub.icon className="w-4 h-4 text-brand-orange animate-pulse" />
              <span>{activeSub.name}</span>
            </div>
            
            <h3 className="text-xl md:text-2xl font-extrabold font-heading text-white tracking-tight uppercase">
              {activeSub.title}
            </h3>
            
            <p className="text-zinc-400 text-xs leading-relaxed font-sans">
              {activeSub.desc}
            </p>
          </div>

          <div className="space-y-4 border-t border-zinc-900/60 pt-4">
            <div className="text-[8px] text-zinc-550 border-b border-zinc-900 pb-1 flex justify-between">
              <span>TECHNICAL SPECIFICATIONS</span>
              <span className="text-brand-orange font-bold">CALIBRATED // SECURE</span>
            </div>

            <div className="space-y-2">
              {activeSub.specs.map((spec, sIdx) => (
                <div key={sIdx} className="flex justify-between items-center text-xs py-1 border-b border-zinc-950/60">
                  <span className="text-zinc-500 font-medium text-[9px] uppercase tracking-wider">{spec.label}</span>
                  <span className={`font-bold ${spec.isOrange ? "text-brand-orange" : "text-white"}`}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive 2D Vector Blueprint (Col-7) */}
        <div className="lg:col-span-7 border border-zinc-900 bg-[#070707] p-6 rounded-sm hud-corners flex flex-col justify-between min-h-[440px] relative overflow-hidden">
          
          {/* Blueprint Header */}
          <div className="flex justify-between items-center z-10 w-full mb-4">
            <div className="font-mono text-[8px] text-zinc-550 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
              <span>{activeSub.diagramLabel}</span>
            </div>
            
            {/* View toggle switcher */}
            <div className="flex border border-zinc-900 bg-brand-black p-0.5 rounded-sm text-[8px]">
              <button 
                onClick={() => setViewMode("side")}
                className={`px-3 py-1 cursor-pointer rounded-sm tracking-widest ${viewMode === "side" ? "bg-brand-orange text-white font-bold" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                SIDE_VIEW
              </button>
              <button 
                onClick={() => setViewMode("top")}
                className={`px-3 py-1 cursor-pointer rounded-sm tracking-widest ${viewMode === "top" ? "bg-brand-orange text-white font-bold" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                TOP_DOWN
              </button>
            </div>
          </div>

          {/* Interactive Blueprint Vector Drawing Container */}
          <div className="flex-grow flex items-center justify-center relative w-full h-[280px] select-none my-2">
            
            {/* Side-view SVG blueprint */}
            <AnimatePresence mode="wait">
              {viewMode === "side" ? (
                <motion.svg 
                  key="side-view"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  viewBox="0 0 540 220" 
                  className="w-full h-full text-zinc-800 stroke-current fill-none"
                >
                  {/* Ground grid lines */}
                  <line x1="20" y1="180" x2="520" y2="180" stroke="#1f1f1f" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="20" y1="190" x2="520" y2="190" stroke="#121212" strokeWidth="1" />
                  
                  {/* 3D Chassis wireframe profile */}
                  <path 
                    d="M 120 170 L 160 170 L 180 150 L 300 120 L 360 120 L 400 150 L 440 170 L 470 170 M 120 170 L 100 150 L 160 120 L 220 90 L 300 90 L 360 100 L 400 150"
                    className={`transition-colors duration-500 ${activeSubsystemId === "chassis" ? "stroke-brand-orange stroke-[2]" : "stroke-zinc-800 stroke-[1.2]"}`}
                  />
                  {/* Driver Cockpit roll hoop and seat */}
                  <path 
                    d="M 270 90 Q 285 45 300 90 M 260 110 L 290 140 L 330 140" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "chassis" ? "stroke-brand-orange stroke-[1.5]" : "stroke-zinc-850 stroke-[1]"}`}
                  />
                  
                  {/* Powertrain accumulator cage assembly */}
                  <rect 
                    x="290" y="105" width="70" height="42" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "powertrain" ? "stroke-brand-orange stroke-[2] fill-brand-orange/5" : "stroke-zinc-850 stroke-[1] fill-none"}`}
                  />
                  <line x1="300" y1="115" x2="350" y2="135" className={activeSubsystemId === "powertrain" ? "stroke-brand-orange animate-pulse" : "stroke-zinc-850"} />

                  {/* Aerodynamics wings */}
                  {/* Front wing profile */}
                  <path 
                    d="M 80 180 L 120 180 M 70 165 L 75 185 L 90 185 M 95 182 L 105 168 L 115 168" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "aerodynamics" ? "stroke-brand-orange stroke-[2] fill-brand-orange/5" : "stroke-zinc-800 stroke-[1.2]"}`}
                  />
                  {/* Rear wing profile */}
                  <path 
                    d="M 460 85 L 500 85 M 460 100 L 500 100 M 460 70 L 465 110 L 485 110 L 480 70 Z" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "aerodynamics" ? "stroke-brand-orange stroke-[2] fill-brand-orange/5" : "stroke-zinc-800 stroke-[1.2]"}`}
                  />

                  {/* Electronics dashboard, antennas */}
                  <path 
                    d="M 255 105 L 245 90 M 245 90 L 240 92 M 255 105 L 260 115" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "electronics" ? "stroke-brand-orange stroke-[1.5]" : "stroke-zinc-850"}`}
                  />
                  
                  {/* Suspensions & Wheels */}
                  {/* Front wishbone */}
                  <line x1="170" y1="150" x2="160" y2="175" stroke="#333" strokeWidth="1" />
                  <line x1="170" y1="150" x2="190" y2="175" stroke="#333" strokeWidth="1" />
                  {/* Rear wishbone */}
                  <line x1="420" y1="150" x2="410" y2="175" stroke="#333" strokeWidth="1" />
                  <line x1="420" y1="150" x2="430" y2="175" stroke="#333" strokeWidth="1" />

                  {/* Wheels (Interactive / rotating visuals) */}
                  <circle cx="170" cy="175" r="32" className="stroke-zinc-800 stroke-[1.5] fill-none" />
                  <circle cx="170" cy="175" r="14" className="stroke-zinc-850 stroke-[1] fill-none animate-spin" style={{ animationDuration: "12s" }} />
                  
                  <circle cx="420" cy="175" r="34" className="stroke-zinc-800 stroke-[1.5] fill-none" />
                  <circle cx="420" cy="175" r="15" className="stroke-zinc-850 stroke-[1] fill-none animate-spin" style={{ animationDuration: "10s" }} />

                  {/* Wind tunnel air particles (CFD lines overlay) */}
                  <path d="M 30 70 Q 150 70 190 100 T 260 160 T 360 160 T 510 160" stroke="rgba(255, 90, 31, 0.08)" strokeWidth="1.2" />
                  <path d="M 30 110 Q 120 110 140 150 T 220 178 T 350 178 T 510 178" stroke="rgba(255, 90, 31, 0.06)" strokeWidth="1" />

                  {/* Interactive Hotspots Circles */}
                  {/* 1. Chassis Hotspot */}
                  <g 
                    onClick={() => setActiveSubsystemId("chassis")}
                    className="cursor-pointer group/hotspot"
                  >
                    <circle cx="210" cy="100" r="16" className={`transition-all duration-300 ${activeSubsystemId === "chassis" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="210" cy="100" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "chassis" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="210" cy="100" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "3s" }} />
                  </g>

                  {/* 2. Powertrain Hotspot */}
                  <g 
                    onClick={() => setActiveSubsystemId("powertrain")}
                    className="cursor-pointer group/hotspot"
                  >
                    <circle cx="325" cy="125" r="16" className={`transition-all duration-300 ${activeSubsystemId === "powertrain" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="325" cy="125" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "powertrain" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="325" cy="125" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "2.5s" }} />
                  </g>

                  {/* 3. Aerodynamics Hotspot */}
                  <g 
                    onClick={() => setActiveSubsystemId("aerodynamics")}
                    className="cursor-pointer group/hotspot"
                  >
                    <circle cx="475" cy="85" r="16" className={`transition-all duration-300 ${activeSubsystemId === "aerodynamics" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="475" cy="85" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "aerodynamics" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="475" cy="85" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "3.5s" }} />
                  </g>

                  {/* 4. Electronics Hotspot */}
                  <g 
                    onClick={() => setActiveSubsystemId("electronics")}
                    className="cursor-pointer group/hotspot"
                  >
                    <circle cx="260" cy="115" r="16" className={`transition-all duration-300 ${activeSubsystemId === "electronics" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="260" cy="115" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "electronics" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="260" cy="115" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "2s" }} />
                  </g>

                </motion.svg>
              ) : (
                // Top-down SVG blueprint
                <motion.svg 
                  key="top-view"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  viewBox="0 0 540 220" 
                  className="w-full h-full text-zinc-800 stroke-current fill-none"
                >
                  {/* Center midline */}
                  <line x1="20" y1="110" x2="520" y2="110" stroke="#161616" strokeWidth="1" strokeDasharray="5 5" />
                  
                  {/* Symmetric outer body panel outline */}
                  <path 
                    d="M 80 110 L 150 90 L 220 85 L 280 80 L 330 80 L 400 90 L 450 110 M 80 110 L 150 130 L 220 135 L 280 140 L 330 140 L 400 130 L 450 130" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "chassis" ? "stroke-brand-orange stroke-[2]" : "stroke-zinc-800 stroke-[1.2]"}`}
                  />
                  {/* Driver seat box top-down */}
                  <rect x="250" y="95" width="40" height="30" className={activeSubsystemId === "chassis" ? "stroke-brand-orange stroke-[1.5]" : "stroke-zinc-850"} />

                  {/* Tractive batteries pack overlay */}
                  <rect 
                    x="300" y="86" width="70" height="48" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "powertrain" ? "stroke-brand-orange stroke-[2] fill-brand-orange/5" : "stroke-zinc-850 stroke-[1]"}`}
                  />

                  {/* Aerodynamics spoilers */}
                  {/* Front Wing spoiler */}
                  <path 
                    d="M 60 40 L 110 40 L 110 180 L 60 180 M 60 110 L 110 110" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "aerodynamics" ? "stroke-brand-orange stroke-[2] fill-brand-orange/5" : "stroke-zinc-800 stroke-[1.2]"}`}
                  />
                  {/* Rear Wing spoiler */}
                  <path 
                    d="M 440 50 L 485 50 L 485 170 L 440 170 M 440 110 L 485 110" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "aerodynamics" ? "stroke-brand-orange stroke-[2] fill-brand-orange/5" : "stroke-zinc-800 stroke-[1.2]"}`}
                  />

                  {/* Electronics dashboard block */}
                  <rect 
                    x="215" y="98" width="16" height="24" 
                    className={`transition-colors duration-500 ${activeSubsystemId === "electronics" ? "stroke-brand-orange stroke-[1.5] fill-brand-orange/5" : "stroke-zinc-850"}`}
                  />

                  {/* 4 Wheels */}
                  {/* Front Left */}
                  <rect x="140" y="15" width="45" height="24" className="stroke-zinc-800 stroke-[1.2]" />
                  {/* Front Right */}
                  <rect x="140" y="181" width="45" height="24" className="stroke-zinc-800 stroke-[1.2]" />
                  {/* Rear Left */}
                  <rect x="390" y="12" width="50" height="28" className="stroke-zinc-800 stroke-[1.2]" />
                  {/* Rear Right */}
                  <rect x="390" y="180" width="50" height="28" className="stroke-zinc-800 stroke-[1.2]" />

                  {/* Hotspots - Top-down synced */}
                  {/* 1. Chassis Hotspot */}
                  <g onClick={() => setActiveSubsystemId("chassis")} className="cursor-pointer group/hotspot">
                    <circle cx="270" cy="110" r="16" className={`transition-all duration-300 ${activeSubsystemId === "chassis" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="270" cy="110" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "chassis" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="270" cy="110" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "3s" }} />
                  </g>

                  {/* 2. Powertrain Hotspot */}
                  <g onClick={() => setActiveSubsystemId("powertrain")} className="cursor-pointer group/hotspot">
                    <circle cx="335" cy="110" r="16" className={`transition-all duration-300 ${activeSubsystemId === "powertrain" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="335" cy="110" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "powertrain" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="335" cy="110" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "2.5s" }} />
                  </g>

                  {/* 3. Aerodynamics Hotspot */}
                  <g onClick={() => setActiveSubsystemId("aerodynamics")} className="cursor-pointer group/hotspot">
                    <circle cx="460" cy="110" r="16" className={`transition-all duration-300 ${activeSubsystemId === "aerodynamics" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="460" cy="110" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "aerodynamics" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="460" cy="110" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "3.5s" }} />
                  </g>

                  {/* 4. Electronics Hotspot */}
                  <g onClick={() => setActiveSubsystemId("electronics")} className="cursor-pointer group/hotspot">
                    <circle cx="210" cy="110" r="16" className={`transition-all duration-300 ${activeSubsystemId === "electronics" ? "fill-brand-orange/20 stroke-brand-orange stroke-[1.5]" : "fill-brand-black/80 stroke-zinc-700 stroke hover:stroke-brand-orange"}`} />
                    <circle cx="210" cy="110" r="4" className={`transition-colors duration-300 ${activeSubsystemId === "electronics" ? "fill-brand-orange" : "fill-zinc-400 group-hover/hotspot:fill-brand-orange"}`} />
                    <circle cx="210" cy="110" r="12" className="stroke-brand-orange/30 stroke-[1] animate-ping" style={{ animationDuration: "2s" }} />
                  </g>
                </motion.svg>
              )}
            </AnimatePresence>
            
          </div>

          {/* Blueprint Footer */}
          <div className="flex justify-between items-center text-[8px] font-mono text-zinc-650 border-t border-zinc-900 pt-3">
            <span>● SELECT SUBSYSTEM FOR TECHNICAL ANALYSIS</span>
            <span>VIT CHENNAI // SH_SYSTEM_V4.2</span>
          </div>

        </div>

      </div>

      {/* 3. BOTTOM TELEMETRY BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full">
        
        {/* Cooling System Status (Col-3) */}
        <div className="md:col-span-3 border border-zinc-900 bg-brand-charcoal/40 p-4 rounded-sm relative hud-corners flex flex-col justify-between min-h-[90px]">
          <div className="text-[7.5px] text-zinc-550 uppercase tracking-wider flex justify-between">
            <span>COOLING SYSTEM STATUS</span>
            <span className="text-emerald-500 font-bold">NOMINAL</span>
          </div>
          
          <div className="flex gap-1.5 py-2">
            {telemetry.coolingStatus.map((status, i) => (
              <div 
                key={i} 
                className={`flex-1 h-3.5 rounded-sm transition-all duration-300 ${status ? "bg-brand-orange shadow-[0_0_8px_rgba(255,90,31,0.3)] animate-pulse" : "bg-zinc-900"}`}
              />
            ))}
          </div>

          <div className="text-[7.5px] text-zinc-600">SYS_CELLS: 6 ACTIVE CORES</div>
        </div>

        {/* Brake Temp (Col-3) */}
        <div className="md:col-span-3 border border-zinc-900 bg-brand-charcoal/40 p-4 rounded-sm relative hud-corners flex flex-col justify-between min-h-[90px]">
          <div className="text-[7.5px] text-zinc-550 uppercase tracking-wider flex justify-between">
            <span>BRAKE TEMPERATURE</span>
            <span className="text-white font-bold">{telemetry.brakeTemp}°C</span>
          </div>
          
          <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden my-2 border border-zinc-900">
            <div 
              className="h-full bg-gradient-to-r from-brand-orange to-red-600 shadow-[0_0_8px_#FF5A1F]" 
              style={{ width: `${(telemetry.brakeTemp / 700) * 100}%` }}
            />
          </div>

          <div className="text-[7.5px] text-zinc-600">OPERATIONAL BAND: SAFE &lt; 750°C</div>
        </div>

        {/* Tire Pressure PSI (Col-4) */}
        <div className="md:col-span-4 border border-zinc-900 bg-brand-charcoal/40 p-4 rounded-sm relative hud-corners flex flex-col justify-between min-h-[90px]">
          <div className="text-[7.5px] text-zinc-550 uppercase tracking-wider flex justify-between">
            <span>TIRE PRESSURE PSI</span>
            <span className="text-zinc-600 font-mono text-[7px]">SYS_CHECK: OK PKT_LOSS: 0.00%</span>
          </div>
          
          <div className="grid grid-cols-4 gap-2 text-center py-1 mt-1">
            {[
              { label: "FL", val: telemetry.tirePressure.fl },
              { label: "FR", val: telemetry.tirePressure.fr },
              { label: "RL", val: telemetry.tirePressure.rl },
              { label: "RR", val: telemetry.tirePressure.rr }
            ].map((p, idx) => (
              <div key={idx} className="bg-brand-black/60 border border-zinc-950 p-1.5 rounded-sm">
                <div className="text-[6.5px] text-zinc-600">{p.label}</div>
                <div className="text-[10px] font-bold text-white mt-0.5">{p.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* System Latency (Col-2) */}
        <div className="md:col-span-2 border border-zinc-900 bg-brand-charcoal/40 p-4 rounded-sm relative hud-corners flex flex-col justify-between min-h-[90px]">
          <div className="text-[7.5px] text-zinc-550 uppercase tracking-wider flex justify-between">
            <span>SYSTEM LATENCY</span>
            <Settings className="w-3 h-3 text-zinc-600 animate-spin" style={{ animationDuration: "8s" }} />
          </div>
          
          <div className="text-center py-1">
            <div className="text-xl font-bold font-heading text-brand-orange text-glow-orange leading-none">{telemetry.latency}ms</div>
          </div>

          <div className="text-[7px] text-zinc-600 flex justify-between items-center w-full">
            <span>BUS SPEEDS:</span>
            <span className="text-white">1000 HZ</span>
          </div>
        </div>

      </div>

    </div>
  );
}
