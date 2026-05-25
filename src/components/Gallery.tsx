"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Film, Eye, X, Camera, Calendar, ShieldAlert } from "lucide-react";
import { GALLERY_DATA, GalleryItem } from "@/data";

const archiveData: GalleryItem[] = GALLERY_DATA;

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  const categories = ["ALL", ...Array.from(new Set(archiveData.map((item) => item.category.toUpperCase())))];

  const filteredData = activeFilter === "ALL" 
    ? archiveData 
    : archiveData.filter((item) => item.category.toUpperCase() === activeFilter);

  return (
    <section id="gallery" className="relative w-full py-24 bg-brand-charcoal overflow-hidden z-15 border-b border-zinc-900 select-none">
      {/* HUD grid backgrounds */}
      <div className="absolute inset-0 tech-grid-orange pointer-events-none opacity-15 animate-grid-pan" />
      <div className="absolute top-[20%] right-0 w-[500px] h-[500px] bg-gradient-radial from-brand-orange/5 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-805 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="hud-label text-brand-orange">RACING DEVELOPMENT ARCHIVE // FABRICATIONS</span>
              <span className="h-[1px] w-12 bg-brand-orange" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
              DOCUMENTARY
            </h2>
          </div>
          <div className="font-mono text-[10px] text-zinc-500 max-w-xs leading-relaxed">
            Historical logs of Shaurya Racing’s dynamic testing, composite autoclave layups, and chassis integrations. Captured directly in our garages.
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap gap-2 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 border rounded-sm font-mono text-[9px] font-bold tracking-widest transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? "border-brand-orange bg-brand-orange text-white shadow-[0_0_10px_rgba(255,90,31,0.25)]"
                  : "border-zinc-900 bg-brand-black/60 text-zinc-500 hover:border-zinc-800 hover:text-zinc-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Documentary Widescreen Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => setSelectedItem(item)}
              className="relative aspect-video border border-zinc-900 bg-[#050505] rounded-sm hud-corners overflow-hidden cursor-pointer group shadow-lg"
            >
              {/* Image with zoom transition */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-108 transition-all duration-700 ease-out"
                />
              </div>

              {/* Carbon overlay */}
              <div className="absolute inset-0 bg-carbon opacity-20 pointer-events-none" />

              {/* Light Sweep hover effect */}
              <div className="absolute inset-0 light-sweep opacity-30 pointer-events-none" />

              {/* Telemetry metadata overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent p-5 flex flex-col justify-between opacity-90 group-hover:from-[#030303] transition-colors duration-300">
                <div className="flex justify-between items-start text-zinc-500 font-mono text-[7px]">
                  <span>ARCHIVE_REF: #00{item.id}</span>
                  <span className="text-zinc-600">VIT CHENNAI</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-brand-orange text-[8px] font-bold uppercase tracking-widest font-mono">
                    <Film className="w-3 h-3 text-brand-orange" />
                    <span>{item.category}</span>
                  </div>
                  
                  <h3 className="text-sm font-extrabold font-heading text-white tracking-tight uppercase leading-tight group-hover:text-brand-orange transition-colors">
                    {item.title}
                  </h3>
                  
                  {/* Camera parameters metadata */}
                  {item.shutterSpeed && (
                    <div className="flex gap-4 pt-1.5 font-mono text-[7px] text-zinc-550 border-t border-zinc-950/60 w-fit">
                      <span className="flex items-center gap-1"><Camera className="w-3 h-3 text-zinc-650" /> {item.shutterSpeed}</span>
                      <span>{item.aperture}</span>
                      <span>ISO {item.iso}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Hover highlight borders */}
              <div className="absolute inset-0 border border-brand-orange/0 group-hover:border-brand-orange/40 transition-colors duration-300 pointer-events-none" />
              
              {/* Fullscreen icon trigger */}
              <div className="absolute top-4 right-4 p-2 bg-brand-black/80 border border-zinc-900 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm">
                <Eye className="w-3.5 h-3.5 text-brand-orange" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Widescreen Fullscreen Immersive Preview Lightbox Modal */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-brand-black/90 z-[995] flex items-center justify-center p-4 md:p-8 backdrop-blur-md"
            >
              {/* Click backdrop to close */}
              <div className="absolute inset-0 z-0" onClick={() => setSelectedItem(null)} />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-4xl border border-brand-orange/30 bg-[#070707] p-4 rounded-sm hud-corners relative z-10 overflow-hidden flex flex-col md:flex-row gap-6 max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 p-2 border border-zinc-850 text-zinc-500 hover:text-white hover:border-brand-orange transition-all cursor-pointer rounded-sm z-50 bg-[#050505]/95"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Media frame (Col-8) */}
                <div className="md:w-7/12 aspect-video relative border border-zinc-900 rounded-sm overflow-hidden bg-brand-black">
                  <img
                    src={selectedItem.url}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle technical overlay scanline */}
                  <div className="absolute inset-0 bg-carbon opacity-10 pointer-events-none" />
                </div>

                {/* Specs sheets / documentation (Col-4) */}
                <div className="md:w-5/12 flex flex-col justify-between space-y-6 pt-4 md:pt-0 font-mono">
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-brand-orange text-[9px] font-bold tracking-widest uppercase">
                      <Film className="w-4 h-4 text-brand-orange animate-pulse" />
                      <span>{selectedItem.category} // ARCHIVE LOG</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-extrabold font-heading text-white tracking-tight uppercase leading-tight border-b border-zinc-900 pb-3">
                      {selectedItem.title}
                    </h3>

                    <div className="space-y-3 pt-2">
                      <span className="text-[7.5px] text-zinc-550 uppercase tracking-wider block">TELEMETRY PROPERTIES</span>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between py-1 border-b border-zinc-950 text-xs">
                          <span className="text-zinc-500 flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> ARCHIVE DATE:</span>
                          <span className="text-white font-bold">MAY 2026</span>
                        </div>
                        
                        <div className="flex justify-between py-1 border-b border-zinc-950 text-xs">
                          <span className="text-zinc-500 flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5" /> ACCESS LIMITS:</span>
                          <span className="text-brand-orange font-bold uppercase">UNCLASSIFIED</span>
                        </div>

                        {selectedItem.shutterSpeed && (
                          <>
                            <div className="flex justify-between py-1 border-b border-zinc-950 text-xs">
                              <span className="text-zinc-550">SHUTTER VELOCITY:</span>
                              <span className="text-white font-bold">{selectedItem.shutterSpeed}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-zinc-950 text-xs">
                              <span className="text-zinc-550">DIAPHRAGM APERTURE:</span>
                              <span className="text-white font-bold">{selectedItem.aperture}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-zinc-950 text-xs">
                              <span className="text-zinc-550">SENSOR SENSITIVITY:</span>
                              <span className="text-white font-bold">ISO {selectedItem.iso}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-900 flex justify-between items-center text-[8px] text-zinc-650">
                    <span>VIT CHENNAI // SH_SYSTEM_V4.2</span>
                    <span>SECURE DIRECTIVE</span>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
