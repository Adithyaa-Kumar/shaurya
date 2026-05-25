"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Activity } from "lucide-react";
import { STATS_DATA, StatItem } from "@/data";

const statsData: StatItem[] = STATS_DATA;

function Counter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-4xl md:text-6xl font-bold font-heading text-white tracking-tight text-glow-white">
      {count}
      <span className="text-brand-orange text-glow-orange">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative w-full py-24 bg-brand-charcoal overflow-hidden z-15 select-none border-t border-b border-zinc-900">
      {/* HUD scanning orange grid background */}
      <div className="absolute inset-0 tech-grid-orange pointer-events-none opacity-20 animate-grid-pan" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-805 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="hud-label text-brand-orange">TELEMETRY BOARD // DATA SHEET</span>
              <span className="h-[1px] w-12 bg-brand-orange" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
              PERFORMANCE BY THE NUMBERS
            </h2>
          </div>
          <div className="font-mono text-[10px] text-zinc-500 max-w-xs leading-relaxed">
            Real-time track telemetry, historic engineering benchmarks, and our team composition quantified in digital parameters.
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                className="relative bg-[#030303]/60 hover:bg-[#030303] p-8 border border-zinc-900 hover:border-brand-orange/30 transition-all duration-300 hud-corners group"
              >
                <div className="absolute top-2 right-2 font-mono text-[9px] text-zinc-700 tracking-wider">
                  SYS_PARAM_0{idx + 1}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 border border-zinc-800 bg-brand-charcoal text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 rounded-sm">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="hud-label text-[10px] tracking-[0.15em] text-zinc-400">
                      {stat.label}
                    </div>
                  </div>

                  <div className="py-2 flex items-baseline gap-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>

                  <div className="text-zinc-500 text-xs leading-relaxed group-hover:text-zinc-400 transition-colors">
                    {stat.description}
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-40 transition-opacity">
                  <svg className="w-16 h-8 text-brand-orange" viewBox="0 0 100 50">
                    <path
                      d={`M0,50 L20,${40 - Math.random() * 20} L40,${20 - Math.random() * 25} L60,${45 - Math.random() * 15} L80,${30 - Math.random() * 20} L100,5`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Graphical Telemetry Chart */}
        <div className="w-full bg-[#030303] border border-zinc-900 p-6 rounded-sm space-y-4">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
            <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-brand-orange animate-pulse" /> SIMULATED RPM SPECTRUM</span>
            <span>SYSTEM CALIBRATED: v4.2</span>
          </div>
          <div className="h-20 w-full relative overflow-hidden flex items-end gap-[3px]">
            {Array.from({ length: 96 }).map((_, i) => {
              const hPercent = 20 + Math.sin(i * 0.15) * 35 + Math.cos(i * 0.3) * 15 + Math.random() * 10;
              return (
                <div
                  key={i}
                  style={{ height: `${Math.max(10, Math.min(100, hPercent))}%` }}
                  className={`flex-1 transition-all duration-300 ${
                    i > 70 ? "bg-brand-orange opacity-80" : "bg-zinc-800 hover:bg-zinc-650"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
