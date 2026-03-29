"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CommitRoutine() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-full glass rounded-[2.5rem] p-10 shadow-sm flex flex-col justify-between overflow-hidden border-white/5 group bg-white/[0.01]"
    >
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <h3 className="text-white/40 font-bold text-[10px] uppercase tracking-[0.4em]">Synaptic Grid</h3>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {[...Array(49)].map((_, i) => (
            <HeatmapCell key={i} />
          ))}
        </div>
      </div>

      <div className="relative z-10">
        <p className="text-[10px] text-white/20 font-medium tracking-[0.2em] uppercase text-center border-t border-white/5 pt-6">
            Rhythm of contribution
        </p>
      </div>

      {/* Very subtle soft glow */}
      <div 
        className="absolute w-40 h-40 bg-white/[0.03] rounded-full blur-[60px] pointer-events-none z-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          left: mousePos.x - 80,
          top: mousePos.y - 80,
        }}
      />
    </div>
  );
}

function HeatmapCell() {
  return (
    <motion.div
      whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
      className="w-full aspect-square bg-white/[0.02] rounded-[4px] border border-white/[0.02] transition-colors duration-500"
    />
  );
}

