"use client";
/**
 * HERO.TSX  ─  Shaurya Racing
 * ─────────────────────────────────────────────────────────────────────────────
 * This IS the hero section. It runs as a full-screen fixed overlay:
 *   Phase 1 — ECU boot log  (~2.5 s)
 *   Phase 2 — Live telemetry board + speedometer 0→300 + F1 car L→R  (~3.8 s)
 *   Exit    — blur/zoom out, calls onComplete() → reveals dashboard
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroProps { onComplete: () => void; }

// ─── SVG Formula Student Car (side profile) ───────────────────────────────────
function FormulaCar({ speed }: { speed: number }) {
  const g = Math.min(speed / 300, 1); // glow/intensity factor 0-1
  return (
    <svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg"
      style={{ filter: `drop-shadow(0 0 ${4 + g * 16}px rgba(255,90,31,${0.35 + g * 0.5}))` }}>
      {/* Rear wing */}
      <rect x="18" y="26" width="3" height="34" fill="#FF5A1F" opacity="0.9" />
      <rect x="5" y="24" width="30" height="5" rx="1" fill="#FF5A1F" opacity="0.95" />
      <rect x="8" y="29" width="22" height="2.5" rx="0.5" fill="#FF5A1F" opacity="0.45" />
      {/* Body */}
      <path d="M28 78 L55 42 L100 34 L200 30 L300 28 L370 30 L420 38 L450 56 L460 78 Z"
        fill="#111" stroke="#222" strokeWidth="1" />
      <path d="M28 78 L440 82 L460 78 L28 78 Z" fill="#0a0a0a" />
      {/* Sidepods */}
      <path d="M80 60 L180 56 L200 70 L80 74 Z" fill="#0D0D0D" />
      <path d="M300 56 L390 58 L410 72 L300 70 Z" fill="#0D0D0D" />
      {/* Nose */}
      <path d="M420 38 L492 60 L492 65 L450 62 L420 52 Z" fill="#0a0a0a" stroke="#222" strokeWidth="0.8" />
      <path d="M480 60 L512 63 L511 66 L479 64 Z" fill="#FF5A1F" opacity="0.8" />
      {/* Cockpit / halo */}
      <path d="M220 30 L280 28 L290 44 L210 46 Z" fill="#0a0a0a" />
      <path d="M215 42 Q250 21 285 42" stroke="#FF5A1F" strokeWidth="3.5" fill="none" opacity="0.9" />
      <path d="M215 42 Q250 21 285 42" stroke="#fff" strokeWidth="0.8" fill="none" opacity="0.2" />
      {/* Orange livery */}
      <path d="M55 42 L100 34 L100 40 L60 48 Z" fill="#FF5A1F" opacity="0.85" />
      <path d="M380 34 L430 44 L425 50 L375 40 Z" fill="#FF5A1F" opacity="0.85" />
      <rect x="140" y="30" width="220" height="4" rx="1" fill="#FF5A1F" opacity="0.7" />
      <text x="185" y="68" fontFamily="monospace" fontSize="9" fill="#FF5A1F" opacity="0.9" letterSpacing="3">SHAURYA</text>
      {/* Front wing */}
      <path d="M450 62 L510 66 L511 71 L448 71 Z" fill="#111" />
      <rect x="455" y="70" width="53" height="3" rx="0.5" fill="#FF5A1F" opacity="0.7" />
      <rect x="507" y="62" width="3" height="13" rx="0.5" fill="#FF5A1F" opacity="0.9" />
      <rect x="448" y="62" width="3" height="13" rx="0.5" fill="#FF5A1F" opacity="0.9" />
      {/* Rear wheel */}
      <circle cx="80" cy="89" r="22" fill="#0a0a0a" stroke="#333" strokeWidth="1.5" />
      <circle cx="80" cy="89" r="16" fill="#111" />
      <circle cx="80" cy="89" r="9" fill="#0a0a0a" stroke="#FF5A1F" strokeWidth="1.5" opacity="0.8" />
      {[0,60,120,180,240,300].map((a, i) => (
        <line key={i}
          x1={80+9*Math.cos(a*Math.PI/180)} y1={89+9*Math.sin(a*Math.PI/180)}
          x2={80+16*Math.cos(a*Math.PI/180)} y2={89+16*Math.sin(a*Math.PI/180)}
          stroke="#FF5A1F" strokeWidth="1.5" opacity="0.6" />
      ))}
      {/* Front wheel */}
      <circle cx="400" cy="89" r="20" fill="#0a0a0a" stroke="#333" strokeWidth="1.5" />
      <circle cx="400" cy="89" r="14" fill="#111" />
      <circle cx="400" cy="89" r="8" fill="#0a0a0a" stroke="#FF5A1F" strokeWidth="1.5" opacity="0.8" />
      {[0,60,120,180,240,300].map((a, i) => (
        <line key={i}
          x1={400+8*Math.cos(a*Math.PI/180)} y1={89+8*Math.sin(a*Math.PI/180)}
          x2={400+14*Math.cos(a*Math.PI/180)} y2={89+14*Math.sin(a*Math.PI/180)}
          stroke="#FF5A1F" strokeWidth="1.5" opacity="0.6" />
      ))}
      {/* Exhaust glow */}
      {speed > 50 && <ellipse cx="16" cy="72" rx={3+g*10} ry="3" fill="#FF5A1F" opacity={g*0.7} />}
      {/* Motion blur lines at high speed */}
      {speed > 200 && <>
        <rect x="0" y="50" width={g*35} height="1" fill="#FF5A1F" opacity={0.4} />
        <rect x="0" y="60" width={g*22} height="0.5" fill="#FF5A1F" opacity={0.25} />
      </>}
    </svg>
  );
}

// ─── Circular Speedometer ─────────────────────────────────────────────────────
function Speedometer({ speed }: { speed: number }) {
  const cx = 160, cy = 160, r = 128;
  const start = 225, sweep = 270;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const arc = (from: number, to: number, radius: number) => {
    const f = toRad(from), t = toRad(to);
    const x1 = cx+radius*Math.cos(f), y1 = cy+radius*Math.sin(f);
    const x2 = cx+radius*Math.cos(t), y2 = cy+radius*Math.sin(t);
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${to-from>180?1:0} 1 ${x2} ${y2}`;
  };
  const frac = Math.min(speed/300,1);
  const needleAngle = start + frac*sweep;
  const nRad = toRad(needleAngle);
  const color = speed>250?"#FF2200":speed>180?"#FF5A1F":"#FF8C5A";

  return (
    <svg viewBox="0 0 320 320" className="w-full h-full">
      <defs>
        <radialGradient id="sbg"><stop offset="0%" stopColor="#0f0f0f"/><stop offset="100%" stopColor="#050505"/></radialGradient>
        <filter id="og"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="ng"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <circle cx={cx} cy={cy} r="155" fill="#080808" stroke="#1a1a1a" strokeWidth="2"/>
      <circle cx={cx} cy={cy} r="148" fill="url(#sbg)"/>
      {/* Track */}
      <path d={arc(start, start+sweep, r)} fill="none" stroke="#1a1a1a" strokeWidth="12" strokeLinecap="round"/>
      {/* Progress */}
      {speed>0 && <path d={arc(start, start+frac*sweep, r)} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" filter="url(#og)"/>}
      {/* Minor ticks */}
      {Array.from({length:60},(_,i)=>i*5).filter(v=>v%30!==0).map(v=>{
        const a=toRad(start+(v/300)*sweep);
        return <line key={v} x1={cx+(r-8)*Math.cos(a)} y1={cy+(r-8)*Math.sin(a)} x2={cx+(r+2)*Math.cos(a)} y2={cy+(r+2)*Math.sin(a)} stroke="#2a2a2a" strokeWidth="1"/>;
      })}
      {/* Major ticks + labels */}
      {[0,30,60,90,120,150,180,210,240,270,300].map(v=>{
        const a=toRad(start+(v/300)*sweep); const active=v<=speed;
        return (
          <g key={v}>
            <line x1={cx+(r-18)*Math.cos(a)} y1={cy+(r-18)*Math.sin(a)} x2={cx+(r+2)*Math.cos(a)} y2={cy+(r+2)*Math.sin(a)} stroke={active?"#FF5A1F":"#444"} strokeWidth="2"/>
            <text x={cx+(r-33)*Math.cos(a)} y={cy+(r-33)*Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fill={active?"#FF8C5A":"#444"} fontSize="10" fontFamily="monospace" fontWeight="600">{v}</text>
          </g>
        );
      })}
      {/* Needle shadow */}
      <line x1={cx} y1={cy} x2={cx+(r-22)*Math.cos(nRad)} y2={cy+(r-22)*Math.sin(nRad)} stroke="rgba(255,90,31,0.12)" strokeWidth="6" strokeLinecap="round"/>
      {/* Needle */}
      <line x1={cx-12*Math.cos(nRad)} y1={cy-12*Math.sin(nRad)} x2={cx+(r-22)*Math.cos(nRad)} y2={cy+(r-22)*Math.sin(nRad)} stroke="#FF5A1F" strokeWidth="2.5" strokeLinecap="round" filter="url(#ng)"/>
      <circle cx={cx} cy={cy} r="10" fill="#FF5A1F"/>
      <circle cx={cx} cy={cy} r="5" fill="#fff" opacity="0.9"/>
      {/* Digital readout */}
      <text x={cx} y={cy+50} textAnchor="middle" fill="white" fontSize="44" fontFamily="monospace" fontWeight="700" letterSpacing="-1">{String(Math.floor(speed)).padStart(3,"0")}</text>
      <text x={cx} y={cy+68} textAnchor="middle" fill="#FF5A1F" fontSize="10" fontFamily="monospace" letterSpacing="4" opacity="0.9">KM/H</text>
      <text x={cx} y={cy-58} textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace" letterSpacing="5">VELOCITY</text>
      <circle cx={cx} cy={cy} r="88" fill="none" stroke="#111" strokeWidth="1"/>
    </svg>
  );
}

// ─── Speed Streaks ─────────────────────────────────────────────────────────────
function SpeedStreaks({ speed }: { speed: number }) {
  if (speed < 60) return null;
  const g = Math.min(speed/300, 1);
  const count = Math.floor(g*20);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({length:count},(_,i)=>(
        <motion.div key={i}
          className="absolute h-px bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent"
          style={{ top:`${5+(i/count)*90}%`, width:`${50+Math.random()*100*g}px`, opacity:0.08+Math.random()*0.18*g }}
          animate={{ x:["−100%","200vw"] }}
          transition={{ duration:0.22+(1-g)*0.25, repeat:Infinity, delay:i*0.04, ease:"linear" }}
        />
      ))}
    </div>
  );
}

// ─── Main Hero Component ───────────────────────────────────────────────────────
export default function Hero({ onComplete }: HeroProps) {
  const [phase, setPhase] = useState<"boot"|"race"|"exit">("boot");
  const [bootPct, setBootPct] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [rpm, setRpm] = useState(0);
  const [gear, setGear] = useState(1);
  const [throttle, setThrottle] = useState(0);
  const [drsActive, setDrsActive] = useState(false);
  const [batteryTemp, setBatteryTemp] = useState(24);
  const [lapTime, setLapTime] = useState("00:00.000");
  const rafRef = useRef<number|null>(null);

  const bootLogs = [
    "INIT ECU FIRMWARE v4.2.1 ...",
    "CAN BUS TOPOLOGY: 128 NODES ONLINE",
    "BATTERY PACK 600V — CELLS BALANCED",
    "TRACTIVE SYSTEM ARMED",
    "INVERTER TEMP: 38°C — NOMINAL",
    "DRS SERVO CALIBRATION COMPLETE",
    "SUSPENSION DAMPER MAP LOADED",
    "TELEMETRY UPLINK ESTABLISHED",
    "LAUNCH CONTROL ARMED — STANDBY",
    "SHAURYA SR-26 AGNIRATH — READY",
  ];

  // Phase 1 — Boot
  useEffect(() => {
    if (phase !== "boot") return;
    let pct = 0, logI = 0;
    const iv = setInterval(() => {
      pct += 1.4;
      setBootPct(Math.min(pct, 100));
      if (pct % 9 < 1.5 && logI < bootLogs.length) { setLogIndex(logI); logI++; }
      if (pct >= 100) { clearInterval(iv); setTimeout(() => setPhase("race"), 500); }
    }, 25);
    return () => clearInterval(iv);
  }, [phase]);

  // Phase 2 — Race
  useEffect(() => {
    if (phase !== "race") return;
    const DURATION = 3800;
    const start = performance.now();
    const ease = (t: number) => t===0?0:Math.pow(2,10*t-10);

    const tick = (now: number) => {
      const t = Math.min((now-start)/DURATION, 1);
      const et = ease(t);
      setSpeed(et*300);
      setThrottle(Math.min(t*130,100));
      let currentRpm = 1000+et*12500;
      if (t>0.28&&t<0.31){currentRpm*=0.68;setGear(2);}
      else if(t>0.50&&t<0.53){currentRpm*=0.72;setGear(3);}
      else if(t>0.68&&t<0.71){currentRpm*=0.75;setGear(4);}
      else if(t>0.84&&t<0.87){currentRpm*=0.78;setGear(5);}
      else{
        if(t>0.32)setGear(g=>Math.max(g,2));
        if(t>0.54)setGear(g=>Math.max(g,3));
        if(t>0.72)setGear(g=>Math.max(g,4));
        if(t>0.88)setGear(g=>Math.max(g,5));
      }
      setRpm(Math.max(0,Math.floor(currentRpm)));
      if(t>0.6)setDrsActive(true);
      setBatteryTemp(24+et*18);
      const ms=t*68000;
      setLapTime(`${String(Math.floor(ms/60000)).padStart(2,"0")}:${String(Math.floor((ms%60000)/1000)).padStart(2,"0")}.${String(Math.floor(ms%1000)).padStart(3,"0")}`);
      if(t<1){rafRef.current=requestAnimationFrame(tick);}
      else{setTimeout(()=>{setPhase("exit");setTimeout(onComplete,850);},400);}
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if(rafRef.current)cancelAnimationFrame(rafRef.current); };
  }, [phase, onComplete]);

  const carX = phase==="race" ? `${-15+(Math.min(speed,300)/300)*122}%` : "-15%";
  const rpmPct = Math.min((rpm/13500)*100,100);

  return (
    <AnimatePresence>
      {phase !== "exit" && (
        <motion.div
          key="hero"
          initial={{ opacity:1 }}
          exit={{ opacity:0, scale:1.08, filter:"blur(22px) brightness(1.3)" }}
          transition={{ duration:0.85, ease:[0.76,0,0.24,1] }}
          className="fixed inset-0 z-[9999] bg-[#030303] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{ fontFamily:"'Orbitron','Courier New',monospace" }}
        >
          {/* Ambient grid */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{ backgroundImage:"linear-gradient(rgba(255,90,31,0.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,90,31,0.6) 1px,transparent 1px)", backgroundSize:"48px 48px" }} />

          <SpeedStreaks speed={speed} />

          {/* HUD corner brackets */}
          {(["tl","tr","bl","br"] as const).map((c) => (
            <div key={c} className={`absolute pointer-events-none ${c.startsWith("t")?"top-0":"bottom-0"} ${c.endsWith("l")?"left-0":"right-0"} p-3`}>
              <div className="w-5 h-5" style={{
                borderTop:c.startsWith("t")?"1px solid rgba(255,90,31,0.5)":"none",
                borderBottom:c.startsWith("b")?"1px solid rgba(255,90,31,0.5)":"none",
                borderLeft:c.endsWith("l")?"1px solid rgba(255,90,31,0.5)":"none",
                borderRight:c.endsWith("r")?"1px solid rgba(255,90,31,0.5)":"none",
              }}/>
            </div>
          ))}

          {/* Brand mark */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-3 pointer-events-none">
            <div className="w-6 h-px bg-[#FF5A1F]/40"/>
            <span className="text-[10px] tracking-[0.5em] text-[#FF5A1F]/60 uppercase font-bold">SHAURYA RACING</span>
            <div className="w-6 h-px bg-[#FF5A1F]/40"/>
          </div>

          {/* ── BOOT PHASE ────────────────────────────────────────── */}
          {phase === "boot" && (
            <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20,scale:0.97}} transition={{duration:0.4}}
              className="w-full max-w-2xl px-4 space-y-6 relative z-10">
              <div className="flex items-center justify-between text-[10px] tracking-widest text-[#FF5A1F] uppercase">
                <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse"/>SHAURYA SR-26 — ECU BOOT SEQUENCE</span>
                <span className="text-[#555]">VIT CHENNAI // FSAE</span>
              </div>
              <div className="border border-[#FF5A1F]/15 bg-[#080808] p-5 space-y-1.5 relative overflow-hidden">
                <motion.div className="absolute left-0 right-0 h-8 bg-gradient-to-b from-[#FF5A1F]/5 to-transparent pointer-events-none"
                  animate={{top:["-10%","110%"]}} transition={{duration:2.2,repeat:Infinity,ease:"linear"}}/>
                {bootLogs.map((log,i)=>(
                  <div key={i} className="text-[10px] leading-5 transition-colors duration-200"
                    style={{color:i===logIndex?"#FF5A1F":i<logIndex?"#2a2a2a":"#111"}}>
                    <span className="text-[#2a2a2a] mr-3">{String(i+1).padStart(2,"0")}</span>{log}
                    {i===logIndex&&<motion.span className="ml-1 text-[#FF5A1F]" animate={{opacity:[1,0]}} transition={{duration:0.5,repeat:Infinity}}>▋</motion.span>}
                  </div>
                ))}
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[9px] text-[#555] tracking-widest">
                  <span>SYSTEM INITIALIZATION</span>
                  <span className="text-[#FF5A1F]">{Math.floor(bootPct)}%</span>
                </div>
                <div className="w-full h-[3px] bg-[#111] relative overflow-hidden">
                  <div className="h-full bg-[#FF5A1F] transition-all duration-75" style={{width:`${bootPct}%`}}/>
                  <div className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent to-white opacity-30" style={{left:`${bootPct-4}%`}}/>
                </div>
                <div className="text-[8px] text-[#333] tracking-widest">ECU MEMORY — {Math.floor(bootPct*8.19)} / 820 kB</div>
              </div>
            </motion.div>
          )}

          {/* ── RACE PHASE ─────────────────────────────────────────── */}
          {phase === "race" && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}
              className="w-full flex flex-col items-center relative z-10 px-4">

              {/* Telemetry Board */}
              <div className="w-full max-w-5xl">
                {/* Top bar */}
                <div className="flex items-center justify-between text-[9px] tracking-widest text-[#555] mb-3 uppercase">
                  <span className="flex items-center gap-2 text-[#FF5A1F]"><span className="w-1.5 h-1.5 bg-[#FF5A1F] rounded-full animate-pulse"/>TELEMETRY LIVE</span>
                  <span>SR-26 AGNIRATH // LAUNCH CONTROL</span>
                  <span className="text-[#FF5A1F] font-bold">{lapTime}</span>
                </div>

                {/* 3-column grid: stats | speedometer | stats */}
                <div className="grid grid-cols-[1fr_288px_1fr] gap-4 items-center">

                  {/* LEFT */}
                  <div className="space-y-3">
                    {/* RPM */}
                    <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3 space-y-2">
                      <div className="text-[8px] tracking-widest text-[#555]">ENGINE RPM</div>
                      <div className="text-2xl font-bold text-white">{rpm.toLocaleString()}<span className="text-[10px] text-[#555] ml-1">RPM</span></div>
                      <div className="flex gap-0.5">
                        {Array.from({length:20},(_,i)=>(
                          <div key={i} className="flex-1 h-1.5 rounded-sm" style={{background:i<Math.floor(rpmPct/5)?i>16?"#FF2200":"#FF5A1F":"#111"}}/>
                        ))}
                      </div>
                    </div>
                    {/* Gear + Throttle */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3">
                        <div className="text-[8px] tracking-widest text-[#555] mb-1">GEAR</div>
                        <div className="text-5xl font-bold text-[#FF5A1F] text-center leading-none">{gear}</div>
                      </div>
                      <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3 space-y-1">
                        <div className="text-[8px] tracking-widest text-[#555]">THROTTLE</div>
                        <div className="text-lg font-bold text-white">{Math.floor(throttle)}%</div>
                        <div className="w-full h-8 bg-[#0f0f0f] flex items-end">
                          <div className="w-full bg-[#FF5A1F] transition-all duration-75 origin-bottom" style={{height:`${throttle}%`}}/>
                        </div>
                      </div>
                    </div>
                    {/* G-Force */}
                    <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3">
                      <div className="text-[8px] tracking-widest text-[#555] mb-1">LATERAL G-FORCE</div>
                      <div className="text-xl font-bold text-white">{(speed/300*2.4).toFixed(2)}<span className="text-[10px] text-[#555] ml-1">G</span></div>
                      <div className="mt-1 w-full h-1.5 bg-[#0f0f0f]"><div className="h-full bg-[#FF5A1F] transition-all duration-75" style={{width:`${(speed/300)*100}%`}}/></div>
                    </div>
                  </div>

                  {/* CENTER — Speedometer */}
                  <div className="flex flex-col items-center relative">
                    <div className="w-72 h-72"><Speedometer speed={speed}/></div>
                    {drsActive && (
                      <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}
                        className="mt-1 text-[9px] tracking-widest font-bold text-[#FF5A1F] border border-[#FF5A1F]/40 px-2 py-0.5 bg-[#FF5A1F]/10">
                        DRS ACTIVE
                      </motion.div>
                    )}
                  </div>

                  {/* RIGHT */}
                  <div className="space-y-3">
                    {/* Battery temp */}
                    <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3 space-y-2">
                      <div className="text-[8px] tracking-widest text-[#555]">BATTERY TEMP</div>
                      <div className="text-2xl font-bold text-white">{batteryTemp.toFixed(1)}<span className="text-[10px] text-[#555] ml-1">°C</span></div>
                      <div className="flex gap-0.5">
                        {Array.from({length:20},(_,i)=>(
                          <div key={i} className="flex-1 h-1.5 rounded-sm" style={{background:i<Math.floor((batteryTemp/70)*20)?batteryTemp>55?"#FF2200":"#FF5A1F":"#111"}}/>
                        ))}
                      </div>
                    </div>
                    {/* Lap timer */}
                    <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3 space-y-1">
                      <div className="text-[8px] tracking-widest text-[#555]">LAP TIMER</div>
                      <div className="text-xl font-bold text-[#FF5A1F] tracking-wider">{lapTime}</div>
                      <div className="text-[9px] text-[#333]">SECTOR 1: 00:22.1 // OPTIMAL</div>
                    </div>
                    {/* Suspension */}
                    <div className="border border-[#FF5A1F]/20 bg-[#080808] p-3 space-y-1">
                      <div className="text-[8px] tracking-widest text-[#555] mb-1.5">SUSPENSION LOAD</div>
                      {["FL","FR","RL","RR"].map((corner,i)=>{
                        const load=30+(speed/300)*55+Math.sin(speed*0.1+i)*8;
                        return (
                          <div key={corner} className="flex items-center gap-2">
                            <span className="text-[8px] text-[#555] w-4">{corner}</span>
                            <div className="flex-1 h-1.5 bg-[#0f0f0f]"><div className="h-full bg-[#FF5A1F] transition-all duration-100" style={{width:`${Math.min(load,100)}%`}}/></div>
                            <span className="text-[8px] text-[#444] w-5 text-right">{Math.floor(load)}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom status */}
                <div className="flex items-center justify-between mt-3 text-[8px] tracking-widest text-[#333] uppercase">
                  <span>TRACTIVE SYSTEM: ARMED</span>
                  <span className={drsActive?"text-[#FF5A1F]":"text-[#333]"}>DRS: {drsActive?"OPEN":"CLOSED"}</span>
                  <span>FUEL MODE: ATTACK</span>
                </div>
              </div>

              {/* ── F1 Car Track ─────────────────────────────────────── */}
              <div className="w-full mt-4 relative">
                <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF5A1F]/30 to-transparent"/>
                <div className="w-full h-px bg-[#1a1a1a] mt-1"/>
                {/* The car */}
                <div className="absolute bottom-2 h-16 transition-none"
                  style={{ left:carX, width:"300px", marginLeft:"-150px", filter:speed>220?`blur(${(speed-220)/200}px)`:"none", transition:"left 0.05s linear" }}>
                  <FormulaCar speed={speed}/>
                </div>
                {/* Ground shadow */}
                <div className="absolute bottom-0 h-2 rounded-full bg-[#FF5A1F]/20 blur-sm transition-none"
                  style={{ left:carX, width:"200px", marginLeft:"-100px", opacity:Math.min(speed/300,1)*0.4, transition:"left 0.05s linear" }}/>
                <div className="h-20"/>
              </div>
            </motion.div>
          )}

          {/* Bottom label */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.4em] text-[#252525] uppercase pointer-events-none">
            VIT Chennai — Formula Student India
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}