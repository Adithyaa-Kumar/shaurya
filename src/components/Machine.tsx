"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThreeCarConfigurator from "./ThreeCarConfigurator";
import { Compass, Cpu, Layers, Shield, Wind, Zap, Activity } from "lucide-react";

interface MachineModel {
  id: string;
  name: string;
  codename: string;
  year: string;
  chassis: string;
  aerodynamics: string;
  acceleration: string;
  powertrain: string;
  suspension: string;
  peakPower: string;
  mass: string;
  stability: string;
  aeroEfficiency: string;
  icon: any;
}

const machines: MachineModel[] = [
  {
    id: "sr26",
    name: "SR-26 AGNIRATH",
    codename: "AGNIRATH",
    year: "2026",
    chassis: "Carbon Fiber Monocoque",
    aerodynamics: "Active DRS Winglet",
    acceleration: "2.9 seconds",
    powertrain: "Dual Rear Drive Electric",
    suspension: "Double-Wishbone Pushrod",
    peakPower: "175 HP / 130 kW",
    mass: "185 kg",
    stability: "98.4%",
    aeroEfficiency: "3.62 L/D",
    icon: Zap,
  },
  {
    id: "sr24",
    name: "SR-24 ASTRA",
    codename: "ASTRA",
    year: "2024",
    chassis: "Chromoly Steel Spaceframe",
    aerodynamics: "High-Downforce Endplates",
    acceleration: "3.6 seconds",
    powertrain: "KTM 390 Combustion",
    suspension: "Double-Wishbone Pullrod",
    peakPower: "44 HP",
    mass: "220 kg",
    stability: "91.2%",
    aeroEfficiency: "2.95 L/D",
    icon: Shield,
  },
  {
    id: "sr22",
    name: "SR-22 VAYU",
    codename: "VAYU",
    year: "2022",
    chassis: "Brushed Aluminum Spaceframe",
    aerodynamics: "Venturi Underbody Tunnel",
    acceleration: "4.2 seconds",
    powertrain: "Single Emrax Electric",
    suspension: "Direct Actuating Wishbone",
    peakPower: "80 HP / 60 kW",
    mass: "205 kg",
    stability: "89.5%",
    aeroEfficiency: "2.40 L/D",
    icon: Wind,
  },
];

export default function Machine() {
  const [activeId, setActiveId] = useState<string>("sr26");

  const activeCar = machines.find((m) => m.id === activeId) || machines[0];
  const Icon = activeCar.icon;

  return (
    <section id="machine" className="relative w-full py-24 bg-[#050505] overflow-hidden z-15 border-b border-zinc-900 select-none">
      {/* Sci-Fi grid backdrops */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20 animate-grid-pan" />
      <div className="absolute top-[50%] left-0 w-[500px] h-[500px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-805 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="hud-label text-brand-orange">MACHINE SHOWCASE // COGNITIVE DIGITAL TWIN</span>
              <span className="h-[1px] w-12 bg-brand-orange" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
              SH-CONFIGURATOR
            </h2>
          </div>
          <div className="font-mono text-[10px] text-zinc-500 max-w-xs leading-relaxed">
            Select a Shaurya Racing vehicle variant to initialize the 3D digital twin mesh. Review structural parameters and CFD downforce values.
          </div>
        </div>

        {/* Master Configurator split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LEFT SIDE: VERY SMALL vertical machine selector (Col-2) */}
          <div className="lg:col-span-2 flex lg:flex-col gap-3 justify-center">
            {machines.map((car) => {
              const isActive = car.id === activeId;
              const CarIcon = car.icon;
              return (
                <button
                  key={car.id}
                  onClick={() => setActiveId(car.id)}
                  className={`relative flex items-center lg:justify-between justify-center gap-4 px-4 py-5 border rounded-sm font-mono cursor-pointer transition-all duration-300 hud-corners lg:w-full min-w-[130px] lg:min-w-0 ${
                    isActive 
                      ? "border-brand-orange bg-brand-charcoal text-white shadow-[0_0_15px_rgba(255,90,31,0.15)]" 
                      : "border-zinc-900 bg-brand-charcoal/20 text-zinc-650 hover:border-zinc-800 hover:text-zinc-400"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CarIcon className={`w-4 h-4 ${isActive ? "text-brand-orange animate-pulse" : "text-zinc-600"}`} />
                    <div className="flex flex-col text-left">
                      <span className="text-[7px] text-zinc-700 font-bold tracking-wider leading-none">SYS_GEN: {car.year}</span>
                      <span className="text-[10px] font-extrabold tracking-widest mt-1 uppercase leading-none">{car.codename}</span>
                    </div>
                  </div>
                  {/* Small Active indicator dot */}
                  <div className="hidden lg:block">
                    <div className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-brand-orange shadow-[0_0_8px_#FF5A1F] animate-ping" : "bg-zinc-850"}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT SIDE: Large immersive machine information system (Col-10) */}
          <div className="lg:col-span-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* R3F WebGL 3D frame (Col-7) */}
            <div className="md:col-span-7 h-[360px] md:h-[480px] border border-zinc-900 bg-[#070707] rounded-sm hud-corners overflow-hidden relative group">
              {/* Overlay indicators */}
              <div className="absolute top-4 left-4 font-mono text-[8px] text-zinc-550 z-10 flex items-center gap-1.5 pointer-events-none">
                <Activity className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
                <span>ACTIVE_MESH: {activeCar.codename.toUpperCase()}_TWIN.OBJ</span>
              </div>
              <div className="absolute top-4 right-4 font-mono text-[8px] text-brand-orange z-10 font-bold pointer-events-none">
                CFD_MESH: 12.5M NODES
              </div>
              
              <ThreeCarConfigurator activeMachineId={activeCar.id} />
              
              <div className="absolute bottom-4 left-4 font-mono text-[8px] text-zinc-650 z-10 pointer-events-none">
                ROTATION: OrbitControls ENABLED
              </div>
            </div>

            {/* Spec Sheet logs (Col-5) */}
            <div className="md:col-span-5 border border-zinc-900 bg-brand-charcoal/70 p-6 md:p-8 rounded-sm hud-corners flex flex-col justify-between min-h-[360px] md:min-h-[480px] space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCar.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <div className="hud-label text-[9px] text-brand-orange font-bold flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
                      <span>SYS_MODEL_SPECIFICATION</span>
                    </div>
                    <h3 className="text-xl md:text-3xl font-extrabold font-heading text-white tracking-tight uppercase">
                      {activeCar.name}
                    </h3>
                    <div className="font-mono text-[8px] text-zinc-600 leading-none">FS_REGISTRY: {activeCar.year}_STABLE // ACCELERATION: {activeCar.acceleration}</div>
                  </div>

                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="flex justify-between py-1 border-b border-zinc-900/60">
                      <span className="text-zinc-550 flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" /> CHASSIS:</span>
                      <span className="text-white font-bold">{activeCar.chassis}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-900/60">
                      <span className="text-zinc-550 flex items-center gap-1.5"><Wind className="w-3.5 h-3.5" /> AERODYNAMICS:</span>
                      <span className="text-white font-bold">{activeCar.aerodynamics}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-900/60">
                      <span className="text-zinc-550 flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5" /> POWERTRAIN:</span>
                      <span className="text-white font-bold">{activeCar.powertrain}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-900/60">
                      <span className="text-zinc-550 flex items-center gap-1.5"><Compass className="w-3.5 h-3.5" /> SUSPENSION:</span>
                      <span className="text-white font-bold">{activeCar.suspension}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-zinc-900/60">
                      <span className="text-zinc-550 flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> PEAK OUTPUT:</span>
                      <span className="text-brand-orange font-bold">{activeCar.peakPower}</span>
                    </div>
                  </div>

                  {/* Dual metric visual indicators */}
                  <div className="space-y-3 pt-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] text-zinc-500">
                        <span>AERO EFFICIENCY VALUE</span>
                        <span className="text-white">{activeCar.aeroEfficiency}</span>
                      </div>
                      <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                        <div 
                          className="h-full bg-brand-orange transition-all duration-700" 
                          style={{ width: activeCar.id === "sr26" ? "92%" : activeCar.id === "sr24" ? "75%" : "60%" }} 
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] text-zinc-500">
                        <span>CHASSIS STRUCTURAL INTEGRITY</span>
                        <span className="text-white">{activeCar.stability}</span>
                      </div>
                      <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                        <div 
                          className="h-full bg-brand-orange transition-all duration-700" 
                          style={{ width: activeCar.stability }} 
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Specs Footer */}
              <div className="pt-4 border-t border-zinc-900 flex justify-between items-center text-[8px] font-mono text-zinc-650">
                <span>CONFIGURATOR ACTIVE // SECURE</span>
                <span>VIT CHENNAI // SH_SYSTEM_V4.2</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
