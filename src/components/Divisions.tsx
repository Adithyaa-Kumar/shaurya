"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Wind, Compass, Zap, Cpu, Settings2, Hammer, BarChart3, ShieldAlert, X 
} from "lucide-react";

interface Division {
  id: string;
  name: string;
  icon: any;
  shortDesc: string;
  longDesc: string;
  cadParameters: string[];
  performanceGoals: string[];
}

const divisionsData: Division[] = [
  {
    id: "aero",
    name: "Aerodynamics",
    icon: Wind,
    shortDesc: "Wind tunnel optimized carbon aerodynamic systems generating ground effect.",
    longDesc: "Responsible for designing, simulating, and validating the vehicle's aerodynamic components. Using computational fluid dynamics (CFD) and scale wind tunnel testing, the subsystem develops the front wing, multi-element rear wing, sidepods, and undertray diffuser to maximize cornering grip.",
    cadParameters: ["Drag Coefficient: 0.36 Cd", "Peak Downforce: 2000 N @ 100 km/h", "Material: Toray Prepreg Carbon Fiber"],
    performanceGoals: ["Increase downforce-to-drag ratio by 12%", "Optimize active DRS drag reduction to 40%"],
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: Cpu,
    shortDesc: "Custom printed ECUs, high-speed telemetry, and battery BMS systems.",
    longDesc: "The nervous system of the racecar. Designs custom multi-layer PCBs for the Engine Control Unit (ECU), Battery Management System (BMS), wireless telemetry, and steering wheel dashboard displays. Connects all modules via a robust CAN-bus network.",
    cadParameters: ["Data Bus: High-Speed CAN 1 Mbps", "Telemetry Frequency: 433 MHz LoRa", "MCU: ARM Cortex-M7 Dual-Core"],
    performanceGoals: ["Achieve zero-latency sensor telemetry logs", "Deploy redundant fail-safe isolation circuits"],
  },
  {
    id: "powertrain",
    name: "Powertrain",
    icon: Zap,
    shortDesc: "High-voltage energy storage systems and modular transmission gearboxes.",
    longDesc: "Designs the custom 600V accumulator container, thermal cooling layout, and mechanical gearboxes. Engineers planetary wheel-hub gearboxes to translate motor RPM into high traction wheel torque, optimizing efficiency.",
    cadParameters: ["Peak Voltage: 600 V", "Battery Chemistry: Li-ion NMC", "Gearbox Ratio: 4.5:1 Planetary Hub"],
    performanceGoals: ["Thermal cooling operating range < 55°C", "Transmission efficiency of 97.5%"],
  },
  {
    id: "suspension",
    name: "Suspension",
    icon: Compass,
    shortDesc: "Kinematics design and topological optimization of control uprights.",
    longDesc: "Engineers the suspension kinematics, uprights, control arms, and steering column. Implements double-wishbone pushrod suspension topologies. Utilizes advanced metal alloys and custom topology optimization to maximize strength while cutting unsprung mass.",
    cadParameters: ["Dampers: Öhlins TTX25", "Upright Material: Al 7075-T6", "Kinematics Profile: Double-Wishbone Pushrod"],
    performanceGoals: ["Reduce total unsprung assembly mass by 15%", "Achieve ideal tire contact patch stiffness"],
  },
  {
    id: "dynamics",
    name: "Vehicle Dynamics",
    icon: Settings2,
    shortDesc: "Torque vectoring controller, tires modeling, and lap simulations.",
    longDesc: "Focuses on mathematical modeling of the car behavior. Designs real-time torque vectoring controllers, traction control algorithms, and performs lap-time simulation (LTS). Translates track data logs into suspension calibration setups.",
    cadParameters: ["Controller: Torque Vectoring Active", "Tire Model: Pacejka Magic Formula", "Frequency: 100 Hz Loop Speed"],
    performanceGoals: ["Increase corner exit speed by 8%", "Tune traction control slip ratio to 12%"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Hammer,
    shortDesc: "Precision CNC machining, autoclave composite layups, and welding.",
    longDesc: "Bridges the gap between engineering CAD and physical reality. Executes autoclave carbon fiber curing, five-axis CNC machining, structural steel chassis welding jigs, and titanium 3D printing of suspension nodes.",
    cadParameters: ["CNC Tolerance: ±0.01 mm", "Cure Cycles: Autoclave 120°C @ 6 Bar", "Process: Prepreg Vacuum Bagging"],
    performanceGoals: ["Optimize carbon fiber fiber-volume ratio to 62%", "Reduce physical lead-time by 20%"],
  },
  {
    id: "strategy",
    name: "Strategy",
    icon: BarChart3,
    shortDesc: "Lap simulation analysis, pitstop logs, and rulebook audits.",
    longDesc: "Decides race schedules, runs monte-carlo simulation algorithms, monitors tire degradation indicators, and ensures absolute compliance with strict Formula Student rulebooks.",
    cadParameters: ["Simulation Type: Monte-Carlo Laptime", "Compliancy Check: FSAE Rulebook audit", "Analytics Engine: Python / Pandas"],
    performanceGoals: ["Flawless design audit scoring at competitions", "Dynamic pitstop tire calibration strategy"],
  },
  {
    id: "driver",
    name: "Driver Interface",
    icon: ShieldAlert,
    shortDesc: "Ergonomics, custom carbon steering wheel, and cockpit crash safety.",
    longDesc: "Maximizes pilot efficiency and safety. Designs custom carbon fiber bucket seats molded directly to driver anatomy, adjustable racing pedal assemblies, and a carbon fiber cockpit layout.",
    cadParameters: ["Steering Weight: 850 grams", "Seat Layup: Kevlar-Carbon hybrid", "Harness: FIA Approved 6-point"],
    performanceGoals: ["Driver ingress/egress evacuation time < 3s", "Ensure ideal ergonomic pedal angle adjustability"],
  },
];

export default function Divisions() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeDiv = divisionsData.find((d) => d.id === selectedId);

  return (
    <section id="divisions" className="relative w-full py-24 bg-brand-charcoal overflow-hidden z-15 border-b border-zinc-900 select-none">
      {/* HUD background grid */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20 animate-grid-pan" />
      <div className="absolute top-0 left-[30%] w-[500px] h-[500px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-805 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="hud-label text-brand-orange">ENGINEERING DEPARTMENTS // CORE SYSTEMS</span>
              <span className="h-[1px] w-12 bg-brand-orange" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
              THE DEPARTMENTS
            </h2>
          </div>
          <div className="font-mono text-[10px] text-zinc-500 max-w-xs leading-relaxed">
            A cohesive asymmetric framework of engineering divisions. Eight sub-departments coordinating to architect a single, hyper-optimized racing ecosystem.
          </div>
        </div>

        {/* Asymmetric Grid Roster */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {divisionsData.map((division, idx) => {
            const Icon = division.icon;
            
            // Asymmetric col span patterns:
            // index 0, 3: col-span-7
            // index 1, 2: col-span-5
            // index 4, 7: col-span-5
            // index 5, 6: col-span-7
            const isLarge = [0, 3, 5, 6].includes(idx);
            const colSpan = isLarge ? "md:col-span-7" : "md:col-span-5";

            return (
              <motion.div
                key={division.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelectedId(division.id)}
                className={`relative bg-[#050505]/75 hover:bg-[#050505] p-8 border border-zinc-900 hover:border-brand-orange/40 transition-all duration-300 hud-corners cursor-pointer group flex flex-col justify-between min-h-[240px] ${colSpan}`}
              >
                <div className="absolute top-3 right-3 text-zinc-850 font-mono text-[8px] tracking-widest font-bold">
                  DEPT_0{idx + 1}
                </div>

                <div className="space-y-4">
                  <div className="p-3 border border-zinc-800 bg-brand-charcoal text-brand-orange w-fit rounded-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white tracking-tight uppercase group-hover:text-brand-orange transition-colors">
                    {division.name}
                  </h3>

                  <p className="text-zinc-550 text-xs leading-relaxed max-w-md group-hover:text-zinc-400 transition-colors">
                    {division.shortDesc}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-4 text-[9px] font-mono text-zinc-650 group-hover:text-brand-orange transition-colors border-t border-zinc-950/40">
                  <span>EXPAND SCHEMA DIALOG</span>
                  <span className="text-brand-orange">✓</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CAD Blueprint Expanded Dialog Modal */}
        <AnimatePresence>
          {selectedId && activeDiv && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#010101]/90 z-[990] flex items-center justify-center p-4 md:p-6 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-3xl border border-brand-orange/30 bg-[#050505] p-6 md:p-8 rounded-sm hud-corners relative space-y-6 max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 p-2 border border-zinc-850 text-zinc-500 hover:text-white hover:border-brand-orange transition-all cursor-pointer rounded-sm z-50 bg-[#050505]/95"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-brand-orange font-mono text-[10px] font-bold tracking-widest">
                    <activeDiv.icon className="w-4 h-4 animate-pulse" />
                    <span>SUBSYSTEM SCHEMATIC ARCHIVE</span>
                  </div>
                  <h3 className="text-2xl md:text-4xl font-extrabold font-heading text-white tracking-tight uppercase">
                    {activeDiv.name} Division
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-4">
                    <div className="hud-label text-[8px] text-zinc-500 border-b border-zinc-900 pb-1">DEPARTMENT SUMMARY</div>
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                      {activeDiv.longDesc}
                    </p>

                    <div className="space-y-2 pt-2">
                      <div className="hud-label text-[8px] text-zinc-500 border-b border-zinc-900 pb-1">PERFORMANCE GOALS</div>
                      <div className="space-y-1.5">
                        {activeDiv.performanceGoals.map((goal, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs font-mono text-zinc-300">
                            <span className="text-brand-orange font-bold">✓</span>
                            <span>{goal}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border border-zinc-900 bg-brand-charcoal/50 p-6 rounded-sm hud-corners space-y-4">
                    <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500 border-b border-zinc-850 pb-1.5">
                      <span>CAD SPECIFICATION LIST</span>
                      <span className="text-brand-orange">LOGGED: OK</span>
                    </div>

                    <div className="space-y-3">
                      {activeDiv.cadParameters.map((param, idx) => {
                        const [label, val] = param.split(":");
                        return (
                          <div key={idx} className="space-y-1">
                            <div className="hud-label text-[7px] text-zinc-550">{label}</div>
                            <div className="text-sm font-mono text-white font-bold">{val}</div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="w-full bg-[#030303] h-20 border border-zinc-900 rounded-sm p-3 flex flex-col justify-between font-mono text-[7px] text-zinc-600 relative overflow-hidden">
                      <div className="flex justify-between">
                        <span>SYS_LOG_ACTIVE</span>
                        <span className="text-brand-orange animate-pulse">REC ●</span>
                      </div>
                      
                      <svg className="absolute inset-x-0 bottom-0 h-10 w-full text-brand-orange/20" viewBox="0 0 100 50" preserveAspectRatio="none">
                        <path d="M0,25 Q15,5 30,25 T60,25 T90,25 L100,50 L0,50 Z" fill="currentColor" stroke="rgba(255,90,31,0.5)" strokeWidth="1" />
                      </svg>
                      
                      <div className="flex justify-between z-10">
                        <span>FREQ: 1000 HZ</span>
                        <span>ERRORS: 0</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-900 flex justify-between items-center text-[9px] font-mono text-zinc-650">
                  <span>VIT CHENNAI FORMULA CORE SYSTEMS</span>
                  <span>SYSTEM CALIBRATED: v4.2</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
