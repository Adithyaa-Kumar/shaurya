"use client";

interface Partner {
  name: string;
  role: string;
}

const partners: Partner[] = [
  { name: "ANSYS", role: "Aerodynamic Simulation" },
  { name: "SOLIDWORKS", role: "3D CAD Modelling" },
  { name: "ALTIUM", role: "Electronic PCB Design" },
  { name: "IPG AUTOMOTIVE", role: "Vehicle Dynamics Sim" },
  { name: "ÖHLINS RACING", role: "Active Dampers" },
  { name: "BREMBO", role: "Precision Braking" },
  { name: "HOOSIER TIRES", role: "Racing Compound" },
  { name: "MOTUL", role: "High-Temp Lubricants" },
  { name: "VIT CHENNAI", role: "Academic Patron" },
];

export default function Sponsors() {
  const marqueeList = [...partners, ...partners];

  return (
    <section id="sponsors" className="relative w-full py-20 bg-[#050505] overflow-hidden z-15 select-none border-b border-zinc-900">
      {/* Grid backdrops */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center items-center gap-2">
            <span className="h-[1px] w-12 bg-brand-orange" />
            <span className="hud-label text-brand-orange">POWERED BY INNOVATION PARTNERS</span>
            <span className="h-[1px] w-12 bg-brand-orange" />
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold font-heading tracking-tight uppercase text-white animate-pulse">
            TECHNICAL PARTNERS & SPONSORS
          </h2>
          <p className="text-zinc-550 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            Collaborating with global engineering organizations providing advanced simulation suites, materials, and hardware.
          </p>
        </div>

        {/* Seamless Infinite Marquee */}
        <div className="relative w-full overflow-hidden py-4 border-t border-b border-zinc-900 bg-brand-charcoal/30 flex items-center">
          
          {/* Edge Blur Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

          {/* Marquee Track Loop */}
          <div className="flex gap-12 w-max animate-marquee">
            {marqueeList.map((partner, i) => (
              <div 
                key={i} 
                className="flex items-center gap-4 bg-[#070707] border border-zinc-900 p-4 rounded-sm hover:border-brand-orange/30 transition-colors duration-300 min-w-[200px] cursor-default group hover:shadow-[0_0_15px_rgba(255,90,31,0.05)]"
              >
                {/* Monocromic Logo Grid */}
                <div className="w-8 h-8 rounded-sm bg-zinc-900 flex items-center justify-center font-mono font-bold text-xs text-zinc-500 group-hover:text-brand-orange group-hover:bg-brand-orange/10 transition-colors duration-300">
                  {partner.name[0]}
                </div>
                
                <div className="space-y-0.5 select-none">
                  <div className="text-sm font-extrabold font-heading text-zinc-400 group-hover:text-white transition-colors tracking-tight uppercase">
                    {partner.name}
                  </div>
                  <div className="hud-label text-[7px] text-zinc-600 group-hover:text-zinc-550 transition-colors">
                    {partner.role}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
