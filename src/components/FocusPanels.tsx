"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wind, Zap, Cpu, Compass, ArrowUpRight } from "lucide-react";

interface FocusDomain {
  id: string;
  name: string;
  icon: any;
  title: string;
  desc: string;
  telemetry: { label: string; value: string }[];
  diagram: string;
}

const focusData: FocusDomain[] = [
  {
    id: "aero",
    name: "AERODYNAMICS",
    icon: Wind,
    title: "Ground Effect Venturi Tuned Wings",
    desc: "CFD-engineered carbon composite surfaces designed to generate high vertical downforce, stabilizing acceleration bounds in corners.",
    telemetry: [
      { label: "FRONT CL COEFF", value: "-1.85 Cl" },
      { label: "DRAG COEFFICIENT", value: "0.38 Cd" },
      { label: "ACTIVE DRS RESPONSE", value: "150ms" },
    ],
    diagram: "CFD_FLOW_GRID_2D // ACTIVE",
  },
  {
    id: "powertrain",
    name: "POWERTRAIN",
    icon: Zap,
    title: "600V Custom Tractive Battery Cell Pack",
    desc: "Topological water-cooled lithium battery cells driving dual permanent magnet AC motors with active planetary hub transmissions.",
    telemetry: [
      { label: "PEAK OUTPUT", value: "130 kW" },
      { label: "PACK VOLTAGE", value: "588 V" },
      { label: "THERMAL THRESHOLD", value: "55°C max" },
    ],
    diagram: "BMS_INVERTER_FLOW // LOGGED",
  },
  {
    id: "electronics",
    name: "ELECTRONICS",
    icon: Cpu,
    title: "Dual Core CAN-Bus ECU Architecture",
    desc: "Autonomous torque vectoring logic, redundant BMS logging, wireless LoRa telemetry node telemetry loops in real-time.",
    telemetry: [
      { label: "CAN BUS SPEEDS", value: "1 Mbps" },
      { label: "TELEMETRY REACH", value: "3.2 km" },
      { label: "SENSORS LOGGED", value: "96 Channels" },
    ],
    diagram: "ARM_CORTEX_PCBA // SECURE",
  },
  {
    id: "chassis",
    name: "CHASSIS & DYNAMICS",
    icon: Compass,
    title: "Carbon Fiber Monocoque Sandwich",
    desc: "Prepreg composite autoclave monocoque layouts with topologically optimized wishbone uprights machined from aerospace titanium.",
    telemetry: [
      { label: "TORSIONAL SHEAR", value: "2450 Nm/Deg" },
      { label: "UNSPRUNG WEIGHT", value: "8.5 kg" },
      { label: "LATERAL LOAD BIAS", value: "50:50 Ideal" },
    ],
    diagram: "MONO_LAYUP_CORE // STABLE",
  },
];

export default function FocusPanels() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 select-none">
      {focusData.map((focus) => {
        const Icon = focus.icon;
        const isHovered = hoveredId === focus.id;

        return (
          <div
            key={focus.id}
            onMouseEnter={() => setHoveredId(focus.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="relative border border-zinc-900 bg-[#070707] hover:border-brand-orange/40 p-6 rounded-sm hud-corners cursor-pointer transition-colors duration-300 overflow-hidden flex flex-col justify-between min-h-[260px] group"
          >
            {/* Soft grid background */}
            <div className="absolute inset-0 tech-grid-orange opacity-5 pointer-events-none" />

            <div className="space-y-4 relative z-15">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-2 border border-zinc-800 bg-brand-charcoal text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 rounded-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="hud-label text-[10px] text-zinc-450 tracking-widest">{focus.name}</span>
                </div>
                <div className="text-[8px] font-mono text-zinc-700 tracking-wider">
                  MODULE_{focus.id.toUpperCase()}
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-bold font-heading text-white tracking-tight uppercase group-hover:text-brand-orange transition-colors">
                  {focus.title}
                </h3>
                <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
                  {focus.desc}
                </p>
              </div>
            </div>

            {/* Unfolding engineering panel on Hover */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ 
                height: isHovered ? "auto" : 0, 
                opacity: isHovered ? 1 : 0 
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 overflow-hidden pt-4 border-t border-zinc-900/60 mt-4 space-y-4"
            >
              <div className="flex justify-between items-center text-[7px] font-mono text-zinc-600 border-b border-zinc-950 pb-1.5">
                <span>{focus.diagram}</span>
                <span className="text-brand-orange">READING... OK</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {focus.telemetry.map((tele, idx) => (
                  <div key={idx} className="bg-[#030303] border border-zinc-950 p-2 rounded-sm text-center">
                    <div className="hud-label text-[6px] text-zinc-600">{tele.label}</div>
                    <div className="font-mono text-[9px] text-white font-bold tracking-tight">{tele.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Expand link indicator */}
            <div className="flex justify-between items-center pt-4 text-[9px] font-mono text-zinc-650 group-hover:text-brand-orange transition-colors z-10 mt-auto border-t border-zinc-950/40">
              <span>EXPLORE INTERACTIVE TELEMETRY</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
