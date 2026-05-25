"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Send, Cpu, Zap, Wind, AlertCircle } from "lucide-react";

interface RecruitmentDomain {
  name: string;
  subsystem: string;
  icon: any;
  skills: string[];
}

const domains: RecruitmentDomain[] = [
  {
    name: "AERO & COMPOSITES",
    subsystem: "CFD & CAD Division",
    icon: Wind,
    skills: ["SolidWorks CAD", "ANSYS Fluent CFD", "Composite layup design", "Structural testing"],
  },
  {
    name: "TRACTIVE SYSTEMS",
    subsystem: "Powertrain & Energy",
    icon: Zap,
    skills: ["High-Voltage Accumulator", "Altium Circuit Design", "C++ Embedded firmware", "Thermal cooling models"],
  },
  {
    name: "VEHICLE DYNAMICS",
    subsystem: "Suspension & Steering",
    icon: Cpu,
    skills: ["Suspension kinematics", "Topological optimization", "Öhlins TTX dampening", "MATLAB & Simulink"],
  },
];

export default function Recruitment() {
  const [terminalActive, setTerminalActive] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SHAURYA TELEMETRY SYSTEM CONSOLE v4.2",
    "ENTER 'help' TO ACCESS MISSION DIRECTIVES.",
    "",
  ]);

  // Contact Form States
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subsystem: "aero",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];

    switch (cmd) {
      case "help":
        response = [
          `> ${terminalInput}`,
          "AVAILABLE DIRECTIVES:",
          "  list-domains : Displays active subsystem recruitment rosters.",
          "  apply        : Launches the official application gateway form.",
          "  clear        : Flushes telemetry logs from memory.",
          "  exit         : Terminate console connection.",
        ];
        break;
      case "list-domains":
        response = [
          `> ${terminalInput}`,
          "RETRIEVING SUBSYSTEM ENROLLMENT DATA...",
          "=====================================",
          "1. AERODYNAMICS & COMPOSITES DIVISION",
          "   - Core: Prepreg autoclave layups, aerodynamic fluid calculations",
          "2. HIGH-VOLTAGE BATTERY & EMBEDDED CONSOLE",
          "   - Core: Lithium tractive cells, Altium PCB schematics, CAN nodes",
          "3. VEHICLE HANDLERS & TRACK CONTROLLER",
          "   - Core: Kinematic double-wishbone modeling, telemetry lap sims",
          "=====================================",
          "TYPE 'apply' TO RECRUIT DIRECTLY.",
        ];
        break;
      case "apply":
        response = [
          `> ${terminalInput}`,
          "LAUNCHING APPLICATION GATEWAY INTERFACE...",
          "-------------------------------------",
          "APPLICATION PORTAL LOADED SUCCESSFULLY.",
          "Please fill the Command Center form on the left",
          "or send your resume directly to: shaurya.racing@vit.ac.in",
          "with subject line: [RECRUITMENT-SR26] Subsystem",
          "-------------------------------------",
        ];
        break;
      case "clear":
        setTerminalLogs([]);
        setTerminalInput("");
        return;
      case "exit":
        setTerminalActive(false);
        setTerminalInput("");
        return;
      default:
        response = [
          `> ${terminalInput}`,
          `COMMAND NOT RECOGNIZED: '${cmd}'.`,
          "TYPE 'help' FOR COMPATIBLE ARGUMENTS.",
        ];
    }

    setTerminalLogs((prev) => [...prev, ...response, ""]);
    setTerminalInput("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: "", email: "", subsystem: "aero", message: "" });
    }, 3000);
  };

  return (
    <section id="recruitment" className="relative w-full py-24 bg-brand-charcoal overflow-hidden z-15 border-b border-zinc-900 select-none">
      {/* Sci-Fi Blueprint grid backdrops */}
      <div className="absolute inset-0 tech-grid-orange pointer-events-none opacity-20 animate-grid-pan" />
      <div className="absolute top-[30%] right-0 w-[500px] h-[500px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-805 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="hud-label text-brand-orange">BUILD THE FUTURE OF MOTORSPORT</span>
              <span className="h-[1px] w-12 bg-brand-orange" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
              JOIN THE MISSION
            </h2>
          </div>
          <div className="font-mono text-[10px] text-zinc-500 max-w-xs leading-relaxed">
            We do not look for student club participants. We scout elite engineers, developers, and designers ready to dedicate themselves to competitive racing excellence.
          </div>
        </div>

        {/* Info Grid and Terminal Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Command Center Contact Form (Col-5) */}
          <div className="lg:col-span-5 border border-zinc-900 bg-[#070707] p-8 rounded-sm hud-corners space-y-6">
            <div className="flex justify-between items-center text-[8px] font-mono text-zinc-550 border-b border-zinc-900 pb-1.5">
              <span>COMMAND_CENTER_TRANSMISSION</span>
              <span className="text-brand-orange">STATUS: OPTIMAL</span>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 font-mono text-xs">
              <div className="space-y-1.5">
                <label className="hud-label text-[8px] text-zinc-500">OPERATOR NAME</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full bg-[#030303] border border-zinc-900 hover:border-zinc-800 focus:border-brand-orange/40 p-3 text-white outline-none rounded-sm transition-colors text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="hud-label text-[8px] text-zinc-500">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Enter secure email"
                  className="w-full bg-[#030303] border border-zinc-900 hover:border-zinc-800 focus:border-brand-orange/40 p-3 text-white outline-none rounded-sm transition-colors text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="hud-label text-[8px] text-zinc-500">TARGET SUBSYSTEM PREFERENCE</label>
                <select
                  value={formState.subsystem}
                  onChange={(e) => setFormState({ ...formState, subsystem: e.target.value })}
                  className="w-full bg-[#030303] border border-zinc-900 hover:border-zinc-850 p-3 text-zinc-400 outline-none rounded-sm transition-colors text-xs"
                >
                  <option value="aero">Aerodynamics & Composites</option>
                  <option value="powertrain">Tractive Powertrain Systems</option>
                  <option value="electronics">Embedded PCB Electronics</option>
                  <option value="dynamics">Vehicle Kinematics Handling</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="hud-label text-[8px] text-zinc-500">ENGINEERING PORTFOLIO BIO</label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Briefly state your technical skills and why you want to join the next generation..."
                  className="w-full bg-[#030303] border border-zinc-900 hover:border-zinc-800 focus:border-brand-orange/40 p-3 text-white outline-none rounded-sm transition-colors text-xs resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-orange hover:bg-[#E64F17] text-white font-mono text-[10px] font-bold tracking-widest transition-all duration-300 rounded-sm hover:shadow-[0_0_15px_rgba(255,90,31,0.2)] cursor-pointer"
              >
                {isSubmitted ? "TRANSMITTING SECURE DATA..." : "TRANSMIT TRANSMISSION"}
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: Command Terminal CLI Simulator (Col-7) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex justify-between items-center text-[8px] font-mono text-zinc-500 border-b border-zinc-900 pb-1.5">
              <span>INTERACTIVE TELEMETRY TERMINAL</span>
              <span>CONNECTION: ENCRYPTED</span>
            </div>

            <div className="w-full border border-brand-orange/25 bg-[#050505] rounded-sm p-6 hud-corners min-h-[380px] flex flex-col justify-between font-mono text-xs text-zinc-350">
              
              {!terminalActive ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 p-4">
                  <Terminal className="w-12 h-12 text-brand-orange animate-pulse" />
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold font-heading text-white tracking-tight">SHAURYA CORE TELEMETRY PORTAL</h3>
                    <p className="text-[10px] text-zinc-500 max-w-sm leading-relaxed mx-auto">
                      Access the recruitment database dashboard directly. Initialize tractive shell protocols to query skills and log portfolios.
                    </p>
                  </div>

                  <button
                    onClick={() => setTerminalActive(true)}
                    className="px-6 py-2.5 border border-brand-orange/40 hover:border-brand-orange bg-brand-orange/10 text-white font-mono text-[9px] tracking-widest transition-all duration-300 hover:scale-102 cursor-pointer rounded-sm hover:shadow-[0_0_15px_rgba(255,90,31,0.15)]"
                  >
                    INITIALIZE MISSION TERMINAL
                  </button>
                </div>
              ) : (
                <div className="flex-grow flex flex-col justify-between h-[340px]">
                  
                  <div className="flex-grow overflow-y-auto space-y-1.5 pr-2 max-h-[290px] select-text">
                    {terminalLogs.map((log, lIdx) => (
                      <div key={lIdx} className="whitespace-pre-wrap leading-relaxed">
                        {log}
                      </div>
                    ))}
                    <div ref={logsEndRef} />
                  </div>

                  <form onSubmit={handleCommand} className="flex items-center gap-2 pt-4 border-t border-zinc-900">
                    <span className="text-brand-orange font-bold animate-pulse">&gt;</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Type a command e.g., 'help', 'list-domains', 'apply'..."
                      className="flex-grow bg-transparent outline-none border-none text-white font-mono text-xs"
                      autoFocus
                    />
                    <button type="submit" className="p-1 border border-zinc-800 text-zinc-550 hover:text-white hover:border-brand-orange transition-all rounded-sm cursor-pointer">
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

            </div>

            <div className="flex items-center gap-2 font-mono text-[8px] text-zinc-600">
              <AlertCircle className="w-3 h-3 text-brand-orange" />
              <span>TERMINAL MODE ENABLES DETAILED PORTFOLIO PROTOCOLS</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
