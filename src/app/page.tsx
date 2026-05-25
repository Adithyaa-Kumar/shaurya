"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navigation";
import Dashboard from "@/components/Dashboard";
import Departments from "@/components/Department";
import Machines from "@/components/Machine";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import Documentary from "@/components/Documentary";
import Sponsors from "@/components/Sponsors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [heroComplete, setHeroComplete] = useState(false);

  return (
    <main className="min-h-screen w-full bg-[#050505] overflow-x-hidden">

      {/* ── Hero = Preloader animation ─────────────────────────── */}
      {/* Sits as fixed overlay until animation finishes */}
      <Hero onComplete={() => setHeroComplete(true)} />

      {/* ── Main Site Content ──────────────────────────────────── */}
      <AnimatePresence>
        {heroComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full"
          >
            {/* Persistent global HUD indicators */}
            <div className="fixed top-4 left-4 z-40 pointer-events-none hidden lg:block">
              <p className="font-mono text-[7px] text-zinc-600 tracking-widest uppercase">
                VIT CHENNAI // SR-26 AGNIRATH // TELEMETRY ACTIVE
              </p>
            </div>
            <div className="fixed top-4 right-4 z-40 pointer-events-none hidden lg:block">
              <div className="flex items-center gap-1.5 font-mono text-[7px] text-zinc-600 tracking-widest">
                <span className="w-1.5 h-1.5 bg-[#FF5A1F] rounded-full animate-pulse shadow-[0_0_6px_#FF5A1F]" />
                SYSTEM ONLINE
              </div>
            </div>

            <Navbar />

            <section id="dashboard"><Dashboard /></section>
            <section id="departments"><Departments /></section>
            <section id="machines"><Machines /></section>
            <section id="timeline"><Timeline /></section>
            <section id="gallery"><Gallery /></section>
            <section id="documentary"><Documentary /></section>
            <section id="sponsors"><Sponsors /></section>
            <section id="contact"><Contact /></section>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}