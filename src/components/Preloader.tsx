"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Zap, Activity, ShieldAlert } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [stage, setStage] = useState<"boot" | "startup" | "launch" | "done">("boot");
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLog, setBootLog] = useState("CALIBRATING INERTIAL SENSORS_");
  const [speed, setSpeed] = useState(0);
  const [rpm, setRpm] = useState(1000);

  const bootLogs = [
    "INITIALIZING TRACTIVE ENGINES...",
    "CONNECTING TO CANBUS SYSTEMS...",
    "VERIFYING BATTERY PACK 600V TEMP...",
    "DRS ACTIVE VALVE TEST: STABLE",
    "LAPTIME ACCELEROMETER CALIBRATING...",
    "SHAURYA FS PORTAL READY FOR LAUNCH",
  ];

  useEffect(() => {
    // 1. Stage: System Boot Logs
    if (stage === "boot") {
      let index = 0;
      const interval = setInterval(() => {
        setBootProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStage("startup"), 400);
            return 100;
          }
          if (prev % 15 === 0 && index < bootLogs.length) {
            setBootLog(bootLogs[index]);
            index++;
          }
          return prev + 2.5;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [stage]);

  useEffect(() => {
    // 2. Stage: Car Startup System checks
    if (stage === "startup") {
      const timeout = setTimeout(() => {
        setStage("launch");
      }, 1800);
      return () => clearTimeout(timeout);
    }
  }, [stage]);

  useEffect(() => {
    // 3. Stage: 0 to 100 Acceleration
    if (stage === "launch") {
      const duration = 1800; // 1.8 seconds to speed up
      const startTime = performance.now();

      const animateLaunch = (time: number) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Exponential speed climb
        const currentSpeed = Math.floor(progress * 108);
        // RPM rises and drops slightly on shifts
        let currentRpm = Math.floor(1000 + progress * 11500);
        if (progress > 0.4 && progress < 0.45) currentRpm = 6000; // shift 1
        if (progress > 0.7 && progress < 0.75) currentRpm = 8000; // shift 2

        setSpeed(currentSpeed);
        setRpm(currentRpm);

        if (progress < 1) {
          requestAnimationFrame(animateLaunch);
        } else {
          setTimeout(() => {
            setStage("done");
            setTimeout(onComplete, 500); // allow zoom animation to settle
          }, 400);
        }
      };

      requestAnimationFrame(animateLaunch);
    }
  }, [stage, onComplete]);

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.15, filter: "blur(20px)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 bg-[#030303] z-[9999] flex flex-col items-center justify-center p-6 font-mono text-zinc-400 select-none overflow-hidden"
        >
          {/* Neon Orange ambient backlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute inset-0 tech-grid-orange opacity-15 pointer-events-none animate-grid-pan" />

          {/* STAGE 0: TELEMETRY BOOT SCREEN */}
          {stage === "boot" && (
            <motion.div
              key="boot-panel"
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-lg border border-brand-orange/20 p-8 bg-brand-charcoal/80 hud-corners space-y-6 relative"
            >
              <div className="flex justify-between items-center text-xs text-brand-orange font-semibold tracking-widest">
                <span className="flex items-center gap-1.5 animate-pulse">
                  <Cpu className="w-4 h-4" /> SHAURYA SYSTEM INITIALIZING
                </span>
                <span className="text-[9px]">SYS_STATUS_BOOTING</span>
              </div>

              <div className="space-y-2 text-[10px] leading-relaxed">
                <div className="text-zinc-650">TELEMETRY DIAGNOSTIC CORE v4.2</div>
                <div className="text-zinc-350">DRIVE TYPE: <span className="text-brand-orange font-bold">ALL-WHEEL DRIVE</span></div>
                <div className="text-zinc-350">ACTIVE PROFILE: <span className="text-white font-bold">SR-26 (AGNIRATH)</span></div>
                <div className="text-brand-orange text-glow-orange truncate mt-4">{bootLog}</div>
              </div>

              {/* Progress dial */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] text-zinc-500">
                  <span>LOGGING CALIBRATION</span>
                  <span>{Math.floor(bootProgress)}%</span>
                </div>
                <div className="w-full h-[2px] bg-zinc-900 overflow-hidden">
                  <motion.div
                    className="h-full bg-brand-orange"
                    style={{ width: `${bootProgress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 1: HOLOGRAPHIC CAR POWER ON */}
          {stage === "startup" && (
            <motion.div
              key="startup-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-lg border border-brand-orange/30 p-8 bg-brand-charcoal/90 hud-corners text-center space-y-6"
            >
              <div className="flex justify-between items-center text-[10px] text-brand-orange font-bold">
                <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> SYSTEM POWER ON</span>
                <span>VOLTAGE: 588 V</span>
              </div>

              {/* Holographic Wireframe Car Silhouette */}
              <div className="relative h-28 flex items-center justify-center border-t border-b border-zinc-900 py-4 overflow-hidden">
                <svg viewBox="0 0 400 150" className="w-full h-full text-brand-orange stroke-current fill-none opacity-40">
                  <path d="M50,110 L90,110 L110,90 L160,80 L220,70 L280,75 L320,110 L350,110" strokeWidth="1.5" />
                  <circle cx="110" cy="110" r="22" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="290" cy="110" r="22" strokeWidth="1" strokeDasharray="3 3" />
                  {/* Glowing sensor links */}
                  <line x1="160" y1="80" x2="220" y2="70" className="animate-pulse stroke-brand-orange" strokeWidth="2.5" />
                </svg>
                {/* Floating telemetry tag */}
                <div className="absolute top-2 left-4 font-mono text-[8px] text-zinc-500 animate-pulse">
                  CALIBRATING DRS SEALS: SECURE
                </div>
              </div>

              <div className="space-y-1">
                <div className="hud-label text-[8px] text-zinc-500">LI-ION INVERTER TEMP</div>
                <div className="text-sm font-semibold text-white">42°C // ALL PACKS BALANCED</div>
              </div>
            </motion.div>
          )}

          {/* STAGE 2: 0 TO 100 KM/H LAUNCH VELOCITY */}
          {stage === "launch" && (
            <motion.div
              key="launch-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-xl text-center space-y-8 relative px-4"
            >
              {/* Dynamic Camera Speed Lines representation */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {Array.from({ length: 15 }).map((_, i) => {
                  const delay = i * 0.1;
                  const top = Math.random() * 100;
                  return (
                    <motion.div
                      key={i}
                      style={{ top: `${top}%` }}
                      initial={{ x: "-100%", width: 0 }}
                      animate={{ x: "200%", width: 80 }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.4,
                        delay: delay,
                        ease: "linear",
                      }}
                      className="absolute h-[1px] bg-brand-orange opacity-40"
                    />
                  );
                })}
              </div>

              {/* Speedometer display */}
              <div className="space-y-2 relative z-10">
                <div className="flex justify-center items-center gap-2">
                  <span className="hud-label text-brand-orange font-bold tracking-[0.25em] flex items-center gap-1">
                    <Activity className="w-4 h-4 animate-ping text-brand-orange" /> VELOCITY ACCELERATING
                  </span>
                </div>
                
                {/* Speed digits */}
                <div className="text-8xl md:text-9xl font-extrabold font-heading tracking-tighter text-white text-glow-orange select-none italic">
                  {speed}
                  <span className="text-lg md:text-2xl font-mono not-italic text-zinc-500 font-bold ml-1">KM/H</span>
                </div>
              </div>

              {/* Graphical dials metrics */}
              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto relative z-10">
                <div className="border border-zinc-900 p-4 bg-brand-charcoal/90 rounded-sm hud-corners">
                  <div className="hud-label text-[7px] text-zinc-500 mb-1">MOTOR SHAFT SPEED</div>
                  <div className="text-base font-bold text-white font-mono">{rpm.toLocaleString()} RPM</div>
                  <div className="w-full h-[2px] bg-zinc-950 mt-1.5 overflow-hidden">
                    <div className="h-full bg-brand-orange" style={{ width: `${(rpm / 12500) * 100}%` }} />
                  </div>
                </div>

                <div className="border border-zinc-900 p-4 bg-brand-charcoal/90 rounded-sm hud-corners">
                  <div className="hud-label text-[7px] text-zinc-500 mb-1">G-FORCE COEFFICIENT</div>
                  <div className="text-base font-bold text-white font-mono">{(1.0 + (speed / 100) * 1.4).toFixed(2)} G</div>
                  <div className="w-full h-[2px] bg-zinc-950 mt-1.5 overflow-hidden">
                    <div className="h-full bg-brand-orange" style={{ width: `${(speed / 108) * 100}%` }} />
                  </div>
                </div>
              </div>

              {/* Camera shake warning indicators */}
              <div className="font-mono text-[8px] text-zinc-600 relative z-10">
                DRAG REDUCTION SYSTEM: RETRACTED // LAUNCH CONTROL ENABLED
              </div>
            </motion.div>
          )}

        </motion.div>
      )}
    </AnimatePresence>
  );
}
