"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, Layers, Wrench, Shield, Film, Calendar, Terminal 
} from "lucide-react";

interface NavItem {
  label: string;
  id: string;
  icon: any;
}

const navItems: NavItem[] = [
  { label: "DASHBOARD", id: "home", icon: LayoutDashboard },
  { label: "DEPARTMENTS", id: "divisions", icon: Layers },
  { label: "MACHINES", id: "machine", icon: Wrench },
  { label: "EVOLUTION", id: "timeline", icon: Calendar },
  { label: "DOCUMENTARY", id: "gallery", icon: Film },
  { label: "SPONSORS", id: "sponsors", icon: Shield },
  { label: "CONTACT", id: "recruitment", icon: Terminal },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);

      // Map positions of each section to track which is currently active
      const sectionElements = navItems.map(item => document.getElementById(item.id));
      const scrollPos = currentScrollY + 250;

      sectionElements.forEach((el, index) => {
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveIndex(index);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 inset-x-0 mx-auto z-[900] w-fit max-w-[95%] pointer-events-auto select-none"
    >
      <nav 
        className="glass-panel rounded-full px-4 py-2.5 flex items-center justify-between gap-2 shadow-[0_10px_40px_rgba(0,0,0,0.6)] border border-brand-orange/15 hover:border-brand-orange/30 transition-colors duration-500 relative"
        style={{
          boxShadow: "0 0 25px rgba(255, 90, 31, 0.05), 0 10px 40px rgba(0,0,0,0.6)"
        }}
      >
        <div className="absolute inset-0 rounded-full bg-brand-orange/[0.01] pointer-events-none" />

        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const isHovered = hoveredIndex === idx;
          const isActive = activeIndex === idx;

          return (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative flex items-center gap-2 h-10 px-3 md:px-4 rounded-full font-mono text-[10px] font-bold tracking-widest text-zinc-400 hover:text-white transition-colors duration-300 cursor-pointer overflow-hidden group"
            >
              {/* Active element layout background pill */}
              {isActive && (
                <motion.div
                  layoutId="activeNavBackground"
                  className="absolute inset-0 bg-brand-orange/10 rounded-full border border-brand-orange/20 z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}

              {/* Icon rendering */}
              <span className={`relative z-10 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center ${
                isActive ? "text-brand-orange text-glow-orange" : "text-zinc-450 group-hover:text-white"
              }`}>
                <Icon className="w-4 h-4" />
              </span>

              {/* Morphing expanding text panel on hover */}
              <motion.span
                initial={{ width: 0, opacity: 0 }}
                animate={{ 
                  width: isHovered ? "auto" : 0, 
                  opacity: isHovered ? 1 : 0 
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 whitespace-nowrap overflow-hidden font-semibold text-[8px] md:text-[9px] text-zinc-200 uppercase"
              >
                {item.label}
              </motion.span>

              {/* Glowing micro-underline indicator */}
              {isHovered && (
                <motion.div 
                  layoutId="hoverNavUnderline"
                  className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_#FF5A1F]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </motion.div>
  );
}
