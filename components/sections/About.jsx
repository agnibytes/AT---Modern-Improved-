"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { Shield, Cpu, Target } from "lucide-react";

const About = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle parallax for image
      gsap.to(imageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: -50,
        ease: "none",
      });

      // Floating animation for the HUD card
      gsap.to(".hud-card", {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    setMousePos({ x, y });
  };

  return (
    <section
      id="about"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full py-40 px-6 bg-background text-white overflow-hidden"
    >
      {/* Precision Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Radial glow behind the text area */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 75% 50%, rgba(255,255,255,0.06), transparent 60%)' }} />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        
        {/* Left Side: The Architect's Silhouette */}
        <div className="reveal-element relative w-full aspect-[4/5] max-w-lg mx-auto">
          <div className="absolute inset-0 border border-primary/10 rounded-[4rem] translate-x-6 translate-y-6 -z-1 opacity-20" />
          
          <div 
            ref={imageRef}
            className="relative h-full w-full rounded-[4rem] overflow-hidden group border border-white/10 bg-black"
          >
             <img
                src="/assets/profile.jpg"
                alt="Aaditya Tiwari"
                className="w-full h-full object-cover transition-all duration-1000 grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-100" />
             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          </div>

          {/* Prestige HUD */}
          <div className="hud-card absolute -bottom-12 -right-6 md:-right-12 glass-morphism p-8 rounded-[2.5rem] shadow-2xl border border-white/10 min-w-[320px] backdrop-blur-3xl bg-white/[0.08]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <h4 className="text-white/30 font-bold text-[10px] uppercase tracking-[0.6em]">System Identity</h4>
                </div>
                <Shield className="w-4 h-4 text-primary/20" />
              </div>
              
              <div className="space-y-6">
                <div>
                  <p className="text-[9px] text-primary/40 uppercase tracking-[0.4em] font-bold mb-2">Core Discipline</p>
                  <p className="text-sm font-medium text-white/90 tracking-tight flex items-center gap-3">
                    <Cpu className="w-4 h-4 text-white/20" />
                    AI System Architect
                  </p>
                </div>

                <div>
                  <p className="text-[9px] text-primary/40 uppercase tracking-[0.4em] font-bold mb-2">Philosophy</p>
                  <p className="text-sm font-medium text-white/90 tracking-tight flex items-center gap-3">
                    <Target className="w-4 h-4 text-white/20" />
                    Technological Prestige
                  </p>
                </div>
              </div>
          </div>
        </div>

        {/* Right Side: The Narrative */}
        <div className="relative">
          <div className="flex items-center gap-4 mb-12 reveal-element">
            <div className="h-[1px] w-16 bg-primary/30" />
            <h2 className="text-primary/60 font-bold text-[11px] uppercase tracking-[0.8em]">
              The Vision
            </h2>
          </div>

          <h3 className="reveal-element font-heading font-bold text-[clamp(48px,8vw,88px)] tracking-tighter leading-[0.9] mb-8">
            <span className="block text-white">Architecting</span>
            <span className="block text-white">Digital</span>
            <span className="block italic gradient-text">Legacy.</span>
          </h3>

          <div className="reveal-element mb-14 h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="space-y-10 max-w-xl">
            <p className="reveal-element text-xl md:text-2xl font-normal border-l border-primary/30 pl-8 transition-all hover:border-primary/70 text-white/80 leading-relaxed">
              I am <strong className="text-white font-bold">Aaditya Tiwari</strong>. A curator of digital experiences where mathematical precision meets high-end aesthetics.
            </p>

            <p className="reveal-element text-lg md:text-xl font-medium text-white/70 leading-relaxed">
              Transforming complex systems into <span className="italic font-bold gradient-text">fluid motion</span> and <span className="italic font-bold gradient-text">structural excellence</span>.
            </p>
            
            <div className="reveal-element pt-8 border-t border-white/5">
              <div className="text-4xl text-white/10 font-bold tracking-tighter mb-4 select-none">
                LOGIC x ARTISTRY
              </div>
              <div className="flex items-center gap-12 text-sm text-white/40">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-primary/40">Base</span>
                  <span className="text-white font-medium">NAGPUR, IN</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-primary/40">Method</span>
                  <span className="text-white font-medium">MINIMALIST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

