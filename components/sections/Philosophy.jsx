"use client";

import { useRef, useState } from "react";
import ScrambleText from "@/components/ui/ScrambleText";
import Particles from "@/components/ui/Particles";

const Philosophy = () => {
  const containerRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section 
      ref={containerRef} 
      id="philosophy"
      className="relative w-full min-h-screen py-48 px-6 flex items-center bg-background overflow-hidden"
    >
      <Particles color="#ffffff" quantity={60} staticity={30} />
      
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-32 items-center relative z-10">
        
        <div 
          className="reveal-element relative group cursor-default"
          onMouseEnter={() => setHoveredIdx(0)}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <div className="flex items-center gap-8 mb-16 opacity-30 group-hover:opacity-100 transition-all duration-700">
            <div className="h-[1px] w-16 bg-white" />
            <p className="text-white font-bold text-xs uppercase tracking-[0.8em]">Conventional Logic</p>
          </div>
          
          <h2 className="font-heading font-bold text-[clamp(48px,8vw,100px)] tracking-tighter leading-none mb-10 select-none">
             <ScrambleText text="Most ask:" isHovered={hoveredIdx === 0} color="text-white/60" />
          </h2>
          
          <h2 className="font-heading font-bold text-[clamp(64px,12vw,160px)] tracking-tighter leading-[0.8] uppercase select-none transition-all duration-1000 group-hover:text-white group-hover:translate-x-10 text-white/10">
            WHAT<br/>WORKS<span className="text-white/5">?</span>
          </h2>
        </div>

        <div 
          className="reveal-element relative md:mt-64 cursor-default"
          onMouseEnter={() => setHoveredIdx(1)}
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <div className="flex items-center gap-8 mb-16 opacity-30 group-hover:opacity-100 transition-all duration-700">
            <div className="h-[1px] w-16 bg-primary" />
            <p className="text-primary font-bold text-xs uppercase tracking-[0.8em]">Visionary Approach</p>
          </div>
          
          <h2 className="text-white/40 italic font-light font-heading text-[clamp(48px,8vw,100px)] tracking-tighter leading-none mb-10">
            I ask:
          </h2>
          
          <div className="group">
            <h2 className="text-white font-heading font-bold text-[clamp(48px,8vw,120px)] tracking-tighter leading-none transition-all duration-1000 select-none group-hover:translate-x-10">
               <ScrambleText text="What Is Possible?" isHovered={hoveredIdx === 1} color="text-primary" />
            </h2>
          </div>

          <div className="mt-20 h-[1px] w-full bg-gradient-to-r from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-1000 blur-[0.5px]" />
          <p className="mt-8 text-white/30 text-lg font-light leading-relaxed max-w-sm group-hover:text-white/50 transition-colors duration-700">
            Refusing the status quo. Architecting for where the future is going, not where it is today.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Philosophy;
