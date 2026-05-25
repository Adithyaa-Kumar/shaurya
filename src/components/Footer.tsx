"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail, MapPin, Phone, Globe } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full py-16 bg-[#050505] overflow-hidden z-15 select-none border-t border-zinc-900">
      {/* Sci-Fi Blueprint grid backdrops */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-25" />
      <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-zinc-900">
          
          {/* Logo & Info column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="text-brand-orange font-mono font-bold tracking-tighter text-2xl flex items-center gap-0.5 text-glow-orange animate-pulse">
                S<span className="text-white">HAURYA</span>
              </div>
              <div className="h-4 w-[1px] bg-zinc-800" />
              <div className="hud-label text-[9px] text-zinc-550 font-semibold tracking-[0.25em] pt-1">RACING</div>
            </div>
            
            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
              We are Shaurya Racing, the official Formula Student team of VIT Chennai. We engineer, manufacture, and race high-performance electric racing vehicles.
            </p>

            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-zinc-900 bg-brand-charcoal/40 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/30 transition-all rounded-sm cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-zinc-900 bg-brand-charcoal/40 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/30 transition-all rounded-sm cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-zinc-900 bg-brand-charcoal/40 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/30 transition-all rounded-sm cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
              </a>
              <a
                href="https://vitchannai.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-zinc-900 bg-brand-charcoal/40 text-zinc-500 hover:text-brand-orange hover:border-brand-orange/30 transition-all rounded-sm cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-4">
            <div className="hud-label text-[8px] text-zinc-500 border-b border-zinc-900 pb-1">QUICK NAV</div>
            <div className="grid grid-cols-1 gap-2 font-mono text-[10px] text-zinc-400">
              {["DASHBOARD", "DEPARTMENTS", "MACHINES", "EVOLUTION", "DOCUMENTARY", "SPONSORS", "CONTACT"].map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    const idMap: { [key: string]: string } = {
                      DASHBOARD: "home",
                      DEPARTMENTS: "divisions",
                      MACHINES: "machine",
                      EVOLUTION: "timeline",
                      DOCUMENTARY: "gallery",
                      SPONSORS: "sponsors",
                      CONTACT: "recruitment",
                    };
                    const el = document.getElementById(idMap[link]);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left hover:text-brand-orange transition-colors w-fit cursor-pointer"
                >
                  // {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact coordinates column */}
          <div className="md:col-span-4 space-y-4">
            <div className="hud-label text-[8px] text-zinc-500 border-b border-zinc-900 pb-1">TELEMETRY COORDS</div>
            
            <div className="space-y-3 font-mono text-[10px] text-zinc-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-brand-orange flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-zinc-450">
                  VIT Chennai, Vandalur-Kelambakkam Road, Chennai, Tamil Nadu - 600127
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>shaurya.racing@vit.ac.in</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                <span>+91 44 3993 1555</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-mono text-zinc-650">
          <div>
            © {new Date().getFullYear()} SHAURYA RACING. ALL RIGHTS RESERVED.
          </div>
          
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1 hover:text-brand-orange transition-colors cursor-pointer"
          >
            <span>BACK TO LAUNCH</span>
            <ArrowUp className="w-3 h-3 animate-bounce text-brand-orange" />
          </button>

          <div>
            ENGINEERED IN INDIA.
          </div>
        </div>

      </div>
    </footer>
  );
}
