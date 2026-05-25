"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Wind, Compass, Zap, Cpu, Settings2, Hammer, BarChart3, ShieldAlert, X, Users, Mail, Award
} from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
}

interface Division {
  id: string;
  name: string;
  icon: any;
  shortDesc: string;
  longDesc: string;
  head: TeamMember;
  viceHead: TeamMember;
  members: TeamMember[];
  expertise: string[];
  cadParameters: string[];
  performanceGoals: string[];
}

const divisionsData: Division[] = [
  {
    id: "aero",
    name: "Aerodynamics",
    icon: Wind,
    shortDesc: "Wind tunnel optimized carbon aerodynamic systems generating high vertical downforce.",
    longDesc: "Responsible for designing, simulating, and validating the vehicle's aerodynamic components. Using computational fluid dynamics (CFD) and scale wind tunnel testing, the subsystem develops the front wing, multi-element rear wing, sidepods, and underbody diffuser to maximize cornering grip.",
    head: { name: "Arjun Mehta", role: "Chief Aerodynamicist" },
    viceHead: { name: "Neha Sharma", role: "CFD & Flow Optimization Lead" },
    members: [
      { name: "Kabir Das", role: "Prepreg Carbon Fabricator" },
      { name: "Aisha Sen", role: "Wind Tunnel Testing Specialist" },
      { name: "Rohan Roy", role: "DRS Mechanical Actuation lead" },
      { name: "Sanya Gill", role: "Venturi Diffuser Design Engineer" }
    ],
    expertise: ["CFD Fluid Dynamics", "Scale Wind Tunnel Testing", "Prepreg Composite Layup", "DRS Actuation Systems"],
    cadParameters: ["Drag Coefficient: 0.38 Cd", "Peak Downforce: 2000 N @ 100 km/h", "Material: Toray Prepreg Carbon Fiber"],
    performanceGoals: ["Increase downforce-to-drag ratio by 12%", "Optimize active DRS drag reduction to 40%"]
  },
  {
    id: "suspension",
    name: "Suspension",
    icon: Compass,
    shortDesc: "Kinematics design, dampening calibration, and topological optimization of wishbone elements.",
    longDesc: "Engineers suspension kinematics, uprights, control arms, and the steering column. Implements a double-wishbone pushrod suspension system. Utilizes topology optimization to maximize mechanical strength while reducing unsprung mass.",
    head: { name: "Vikram Malhotra", role: "Kinematics Design Chief" },
    viceHead: { name: "Priya Nair", role: "Uprights Topology Lead" },
    members: [
      { name: "Aditya Rao", role: "Öhlins Dampers Calibrator" },
      { name: "Tanya Sen", role: "Steering Column Designer" },
      { name: "Kunal Das", role: "Wishbone Structural Engineer" },
      { name: "Riya Bose", role: "Finite Element Stress Analyst" }
    ],
    expertise: ["Double-Wishbone Kinematics", "Finite Element Stress Analysis", "Topology Optimization", "Damper Dynamometer Calibration"],
    cadParameters: ["Dampers: Öhlins TTX25", "Upright Material: Al 7075-T6", "Kinematics Profile: Double-Wishbone Pushrod"],
    performanceGoals: ["Reduce total unsprung assembly mass by 15%", "Achieve ideal tire contact patch stiffness"]
  },
  {
    id: "powertrain",
    name: "Powertrain",
    icon: Zap,
    shortDesc: "High-voltage accumulator design, planetary gearing, and thermal cooling circuits.",
    longDesc: "Designs the custom 600V accumulator container, composite packaging, thermal cooling layouts, and planetary gearboxes. Translates high-speed motor RPM into massive traction wheel torque, optimizing drivetrain efficiency.",
    head: { name: "Siddharth Sen", role: "Accumulator Safety Officer" },
    viceHead: { name: "Amit Patel", role: "Planetary Hub Transmission Engineer" },
    members: [
      { name: "Divya Raj", role: "Thermal Fluid Simulation Lead" },
      { name: "Varun Pal", role: "Battery Management Integration" },
      { name: "Kavita Rao", role: "High-Voltage Safety Inspector" },
      { name: "Jatin Roy", role: "Machined Gearbox Specialist" }
    ],
    expertise: ["High-Voltage Accumulator Cages", "Planetary Gearbox Machining", "Thermal Runaway Protection", "Liquid Cooling Circuits"],
    cadParameters: ["Peak Voltage: 600 V", "Battery Chemistry: Li-ion NMC", "Gearbox Ratio: 4.5:1 Planetary Hub"],
    performanceGoals: ["Thermal cooling operating range < 55°C", "Transmission efficiency of 97.5%"]
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: Cpu,
    shortDesc: "Custom printed ECUs, CAN-bus network protocols, and high-frequency wireless telemetry.",
    longDesc: "The nervous system of the racecar. Designs custom multi-layer PCBs for the Engine Control Unit (ECU), Battery Management System (B BMS), steering wheel displays, and telemetry antennas. Connects all modules via a robust CAN-bus network.",
    head: { name: "Ananya Iyer", role: "Embedded Systems Architect" },
    viceHead: { name: "Rahul Mehta", role: "Telemetry Systems Developer" },
    members: [
      { name: "Suresh Pal", role: "Altium PCB Designer" },
      { name: "Nidhi Shah", role: "CAN-bus Network Specialist" },
      { name: "Deepak Sen", role: "Wireless LoRa Engineer" },
      { name: "Meera Gill", role: "Failsafe Shutdown Specialist" }
    ],
    expertise: ["Multi-layer PCB Routing", "C++ Firmware Development", "CAN-bus Telemetry Nodes", "Isolation Redundancy Circuits"],
    cadParameters: ["Data Bus: High-Speed CAN 1 Mbps", "Telemetry Frequency: 433 MHz LoRa", "MCU: ARM Cortex-M7 Dual-Core"],
    performanceGoals: ["Achieve zero-latency sensor telemetry logs", "Deploy redundant fail-safe isolation circuits"]
  },
  {
    id: "dynamics",
    name: "Vehicle Dynamics",
    icon: Settings2,
    shortDesc: "Traction control algorithms, real-time torque vectoring, and telemetry simulators.",
    longDesc: "Focuses on mathematical modeling of the car behavior. Designs real-time torque vectoring controllers, traction control algorithms, and performs lap-time simulation (LTS). Translates track data logs into suspension calibration setups.",
    head: { name: "Rohan Kapoor", role: "Control Systems Chief" },
    viceHead: { name: "Sanjana Roy", role: "Laptime Simulation Specialist" },
    members: [
      { name: "Aryan Goel", role: "Torque Vectoring Software Coder" },
      { name: "Tanya Nair", role: "Tire Slip Ratio Analyst" },
      { name: "Yash Sen", role: "Track Logger Telemetry Decoder" },
      { name: "Arpit Jha", role: "Dynamic Model Calibration Lead" }
    ],
    expertise: ["Torque Vectoring Control", "Tire Pacejka Modelling", "Matlab & Simulink Simulation", "Dynamic Lap Simulations"],
    cadParameters: ["Controller: Torque Vectoring Active", "Tire Model: Pacejka Magic Formula", "Frequency: 100 Hz Loop Speed"],
    performanceGoals: ["Increase corner exit speed by 8%", "Tune traction control slip ratio to 12%"]
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Hammer,
    shortDesc: "CNC tooling, composite autoclave curing cycles, and structural spaceframe welding jigs.",
    longDesc: "Bridges the gap between engineering CAD and physical reality. Executes autoclave carbon fiber curing, five-axis CNC machining, structural steel chassis welding jigs, and titanium 3D printing of suspension nodes.",
    head: { name: "Abhishek Roy", role: "CNC & Tooling Specialist" },
    viceHead: { name: "Karan Johar", role: "Autoclave Composite Lead" },
    members: [
      { name: "Ritu Sen", role: "Autoclave Curing Operator" },
      { name: "Manav Pal", role: "Chassis Welding Jig Designer" },
      { name: "Simran Gill", role: "Five-Axis CAM Programmer" },
      { name: "Joyal K", role: "Metrology Inspection Analyst" }
    ],
    expertise: ["5-Axis CNC Milling", "Autoclave Carbon Curing", "Metrology Dimensional Inspection", "Jig and Fixture Welding"],
    cadParameters: ["CNC Tolerance: ±0.01 mm", "Cure Cycles: Autoclave 120°C @ 6 Bar", "Process: Prepreg Vacuum Bagging"],
    performanceGoals: ["Optimize carbon fiber fiber-volume ratio to 62%", "Reduce physical lead-time by 20%"]
  },
  {
    id: "strategy",
    name: "Strategy",
    icon: BarChart3,
    shortDesc: "Monte-Carlo simulation planners, rulebook auditing, and dynamic competition strategy.",
    longDesc: "Decides race schedules, runs monte-carlo simulation algorithms, monitors tire degradation indicators, and ensures absolute compliance with strict Formula Student rulebooks.",
    head: { name: "Swati Sharma", role: "Design Audit Coordinator" },
    viceHead: { name: "Gaurav Malhotra", role: "Monte-Carlo Strategist" },
    members: [
      { name: "Sneha Das", role: "Rulebook Compliance Auditor" },
      { name: "Kartik Roy", role: "Competition Presentation Coordinator" },
      { name: "Aditi Nair", role: "Dynamic Pitstop Scheduler" },
      { name: "Tushar B", role: "Resource Operations Manager" }
    ],
    expertise: ["Formula Student Audits", "Monte-Carlo Lap Analytics", "Static Event Presentation", "Dynamic Scoring Optimizations"],
    cadParameters: ["Simulation Type: Monte-Carlo Laptime", "Compliancy Check: FSAE Rulebook audit", "Analytics Engine: Python / Pandas"],
    performanceGoals: ["Flawless design audit scoring at competitions", "Dynamic pitstop tire calibration strategy"]
  },
  {
    id: "driver",
    name: "Driver Interface",
    icon: ShieldAlert,
    shortDesc: "Custom Kevlar seats, adjustable FIA pedals, and cockpit safety dynamics.",
    longDesc: "Maximizes pilot efficiency and safety. Designs custom carbon fiber bucket seats molded directly to driver anatomy, adjustable racing pedal assemblies, and a carbon fiber cockpit layout.",
    head: { name: "Mehul Kapoor", role: "Ergonomics Design Chief" },
    viceHead: { name: "Kriti Sharma", role: "Cockpit Safety Dynamics Lead" },
    members: [
      { name: "Sameer Pal", role: "Carbon-Kevlar Composite Layup" },
      { name: "Zoya Gill", role: "FIA Pedal Assembly Designer" },
      { name: "Varun Bose", role: "Steering Wheel Enclosure Housing" },
      { name: "Diya Roy", role: "Impact Attenuator Analyst" }
    ],
    expertise: ["Ergonomic Seat Curing", "Crash Impact Attenuators", "Adjustable Pedal Kinematics", "FIA Impact Safety Parameters"],
    cadParameters: ["Steering Weight: 850 grams", "Seat Layup: Kevlar-Carbon hybrid", "Harness: FIA Approved 6-point"],
    performanceGoals: ["Driver ingress/egress evacuation time < 3s", "Ensure ideal ergonomic pedal angle adjustability"]
  }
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
                className={`relative bg-[#050505]/75 hover:bg-[#050505] p-8 border border-zinc-900 hover:border-brand-orange/40 transition-all duration-300 hud-corners cursor-pointer group flex flex-col justify-between min-h-[240px] light-sweep ${colSpan}`}
              >
                <div className="absolute top-3 right-3 text-zinc-800 font-mono text-[8px] tracking-widest font-bold group-hover:text-brand-orange transition-colors">
                  DEPT_0{idx + 1}
                </div>

                <div className="space-y-4">
                  <div className="p-3 border border-zinc-800 bg-brand-charcoal text-brand-orange w-fit rounded-sm group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white tracking-tight uppercase group-hover:text-brand-orange transition-colors">
                    {division.name}
                  </h3>

                  <p className="text-zinc-500 text-xs leading-relaxed max-w-md group-hover:text-zinc-400 transition-colors">
                    {division.shortDesc}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-4 text-[9px] font-mono text-zinc-600 group-hover:text-brand-orange transition-colors border-t border-zinc-950/40">
                  <span>EXPAND SYSTEM OVERLAY</span>
                  <span className="text-brand-orange">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CAD Blueprint Fullscreen Sliding Overlay Panel */}
        <AnimatePresence>
          {selectedId && activeDiv && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-black/80 z-[990] flex justify-end p-0 backdrop-blur-md"
            >
              {/* Tap to close backdrop */}
              <div 
                className="absolute inset-0 z-0" 
                onClick={() => setSelectedId(null)}
              />

              <motion.div
                initial={{ x: "100%", opacity: 0.8 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "100%", opacity: 0.8 }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className="w-full max-w-2xl border-l border-brand-orange/30 bg-[#070707] p-8 md:p-10 relative z-10 space-y-8 h-full shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-y-auto flex flex-col justify-between"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedId(null)}
                  className="absolute top-6 right-6 p-2 border border-zinc-850 text-zinc-500 hover:text-white hover:border-brand-orange transition-all cursor-pointer rounded-sm z-50 bg-[#050505]/95"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-6">
                  {/* Overlay Header */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brand-orange font-mono text-[9px] font-bold tracking-widest uppercase">
                      <activeDiv.icon className="w-4 h-4 text-brand-orange animate-pulse" />
                      <span>DEPT_MODULE // SYSTEM DIAGNOSTIC</span>
                    </div>
                    
                    <h3 className="text-2xl md:text-4xl font-extrabold font-heading text-white tracking-tight uppercase">
                      {activeDiv.name} Division
                    </h3>
                    <div className="font-mono text-[8px] text-zinc-600">SYS_LOG: CONNECTED // BLURRED_BACKDROP_ACTIVE</div>
                  </div>

                  {/* Main specs and description */}
                  <div className="space-y-4 border-t border-b border-zinc-900 py-6">
                    <div className="hud-label text-[8px] text-zinc-500">DIVISION SUMMARY</div>
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-sans">
                      {activeDiv.longDesc}
                    </p>
                  </div>

                  {/* TEAM STRUCTURE SYSTEM */}
                  <div className="space-y-4">
                    <div className="hud-label text-[8px] text-zinc-550 border-b border-zinc-900 pb-1.5 flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-brand-orange" />
                      <span>TEAM STRUCTURE & ROSTER</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Head */}
                      <div className="bg-brand-black/60 border border-zinc-950 p-4 rounded-sm relative hud-corners flex flex-col justify-between">
                        <span className="text-[7.5px] text-zinc-600 font-bold uppercase">HEAD OF DIVISION</span>
                        <div className="text-xs font-extrabold text-white mt-1 uppercase tracking-tight">{activeDiv.head.name}</div>
                        <div className="text-[8px] text-brand-orange mt-0.5">{activeDiv.head.role}</div>
                      </div>
                      
                      {/* Vice Head */}
                      <div className="bg-brand-black/60 border border-zinc-950 p-4 rounded-sm relative hud-corners flex flex-col justify-between">
                        <span className="text-[7.5px] text-zinc-600 font-bold uppercase">VICE DIVISION HEAD</span>
                        <div className="text-xs font-extrabold text-white mt-1 uppercase tracking-tight">{activeDiv.viceHead.name}</div>
                        <div className="text-[8px] text-brand-orange mt-0.5">{activeDiv.viceHead.role}</div>
                      </div>
                    </div>

                    {/* Member Grid */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[7.5px] text-zinc-550 uppercase tracking-wider block">MEMBER GRID // SPECIALIZED ROLES</span>
                      <div className="grid grid-cols-2 gap-3">
                        {activeDiv.members.map((member, mIdx) => (
                          <div key={mIdx} className="bg-brand-charcoal border border-zinc-900/60 p-3 rounded-sm flex items-center gap-3">
                            <div className="w-7 h-7 rounded-sm bg-zinc-900 text-zinc-500 font-bold text-[10px] flex items-center justify-center border border-zinc-800">
                              {member.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-zinc-300 leading-none">{member.name}</span>
                              <span className="text-[7px] text-zinc-550 font-mono mt-1 uppercase leading-none">{member.role}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Expertise and performance goals */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Subsystem expertise */}
                    <div className="space-y-3">
                      <span className="text-[7.5px] text-zinc-550 border-b border-zinc-900 pb-1 block">TECHNICAL EXPERTISE</span>
                      <div className="flex flex-wrap gap-2">
                        {activeDiv.expertise.map((exp, eIdx) => (
                          <span key={eIdx} className="px-2 py-1 text-[8.5px] font-mono border border-zinc-900 bg-brand-black text-zinc-400 rounded-sm hover:border-brand-orange/30 hover:text-white transition-colors duration-300 cursor-default">
                            {exp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Performance targets */}
                    <div className="space-y-3">
                      <span className="text-[7.5px] text-zinc-550 border-b border-zinc-900 pb-1 block">PERFORMANCE GOALS</span>
                      <div className="space-y-1.5">
                        {activeDiv.performanceGoals.map((goal, gIdx) => (
                          <div key={gIdx} className="flex items-start gap-1.5 text-[10px] text-zinc-400 leading-relaxed font-sans">
                            <span className="text-brand-orange font-bold font-mono">✓</span>
                            <span>{goal}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Footer specs */}
                <div className="pt-6 border-t border-zinc-900 flex justify-between items-center text-[8px] font-mono text-zinc-650 mt-8">
                  <span>VIT CHENNAI // SH_SYSTEM_V4.2</span>
                  <span>CAD MESH REFRESH: LIVE</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
