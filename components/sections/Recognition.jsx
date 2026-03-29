"use client";

import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";

const Recognition = () => {
  const containerRef = useRef(null);

  return (
    <section
      ref={containerRef}
      id="recognition"
      className="relative w-full overflow-hidden bg-background px-6"
      style={{ paddingBlock: "clamp(100px, 12vh, 160px)" }}
    >
      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Central Purple Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] opacity-[0.08] blur-[120px]"
          style={{
            background: "radial-gradient(circle, var(--primary), transparent 70%)",
          }}
        />
        {/* Faint Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='256' height='256' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-[720px] mx-auto flex flex-col items-center text-center">
        {/* Small Label */}
        <div className="reveal-element flex items-center gap-4 mb-8">
          <div className="h-[1px] w-8 bg-primary/40" />
          <span className="text-primary/60 font-bold text-[13px] tracking-[0.6em] uppercase leading-none">
            Official Endorsement
          </span>
          <div className="h-[1px] w-8 bg-primary/40" />
        </div>

        {/* Heading */}
        <h3 className="reveal-element text-white font-heading font-bold text-[clamp(48px,6vw,72px)] tracking-[-0.02em] opacity-95 leading-[1.15] mb-6">
          Leadership<br />
          <span className="gradient-text" style={{ background: "linear-gradient(90deg, #a855f7, #ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            & Diplomacy.
          </span>
        </h3>

        {/* Paragraph */}
        <p className="reveal-element text-[#E5E7EB] text-[18px] font-normal leading-[1.6] mb-10 max-w-[640px]">
          Recognized for strategic leadership, policy thinking, and structured communication 
          within the Student Parliament under the PICSEL Committee.
        </p>

        {/* CTA Button */}
        <div className="reveal-element mb-16">
          <Magnetic strength={0.2}>
            <a
              href="https://www.linkedin.com/feed/update/urn:li:activity:7431926442927566848/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-4 px-12 py-5 rounded-full text-white font-bold text-xs uppercase tracking-[0.4em] transition-all duration-500 overflow-hidden"
              style={{
                border: "1px solid rgba(168, 85, 247, 0.6)",
                background: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Neon Glow on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-primary/10 blur-xl -z-1" />
              <div className="absolute -inset-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-[2px] -z-1" />
              
              <span className="relative z-10">View Endorsement</span>
              <ChevronRight size={18} className="relative z-10 transition-transform duration-500 group-hover:translate-x-2" />
            </a>
          </Magnetic>
        </div>

        {/* Metadata Row */}
        <div className="reveal-element w-full pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold text-[#9CA3AF] uppercase tracking-[0.4em]">Event</span>
            <span className="text-white text-[15px] font-medium">Student Parliament</span>
          </div>
          
          <div className="hidden md:block h-10 w-[1px] bg-white/10" />
          
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold text-[#9CA3AF] uppercase tracking-[0.4em]">Organized By</span>
            <span className="text-white text-[15px] font-medium">PICSEL Committee</span>
          </div>
          
          <div className="hidden md:block h-10 w-[1px] bg-white/10" />
          
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-bold text-[#9CA3AF] uppercase tracking-[0.4em]">Recognition</span>
            <span className="text-primary text-[15px] font-bold">Runner-Up Speaker</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recognition;
