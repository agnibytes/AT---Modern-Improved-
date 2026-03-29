"use client";

import { useRef } from "react";
import { Search, Box, Columns3, Sparkles, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Deconstruct",
    desc: "Peeling back the layers of a problem to find its fundamental core before writing a single line of code.",
    icon: Search,
  },
  {
    title: "Architect",
    desc: "Designing robust, scalable systems that serve as the indestructible foundation for the future.",
    icon: Box,
  },
  {
    title: "Interface",
    desc: "Translating abstract logic into a fluid, intuitive interface that feels like an extension of the user.",
    icon: Columns3,
  },
  {
    title: "Refine",
    desc: "The final layer of cinematic polish. Micro-interactions and performance optimization that define prestige.",
    icon: Sparkles,
  },
];

const HowIThink = () => {
  const containerRef = useRef(null);

  return (
    <section ref={containerRef} id="howithink" className="py-40 px-6 bg-background text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.03),transparent_40%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="reveal-element">
            <h2 className="text-primary/40 font-bold text-xs tracking-[0.6em] uppercase mb-6">The Methodology</h2>
            <h3 className="text-white font-heading font-bold text-[clamp(48px,8vw,88px)] tracking-tighter leading-[0.9]">
               Cognitive <span className="italic gradient-text">Flow.</span>
            </h3>
          </div>
          <p className="reveal-element text-white/50 max-w-sm text-xl font-normal leading-relaxed border-l border-primary/30 pl-8 transition-colors hover:border-primary duration-500">
            Most engineers map requirements to tools. I map problems to systems, and systems to experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="reveal-element relative group">
              <div className="h-full glass-morphism p-10 rounded-[3rem] border border-white/5 transition-all duration-700 hover:-translate-y-3 hover:border-primary/30 shadow-2xl backdrop-blur-3xl">
                <div className="p-5 rounded-[1.5rem] bg-white/5 border border-white/10 w-fit mb-10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500">
                  <step.icon size={32} className="text-white/40 group-hover:text-primary transition-all duration-500" />
                </div>
                
                <h3 className="text-3xl font-bold mb-6 tracking-tighter font-heading group-hover:text-white transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/50 font-normal leading-relaxed text-lg">
                  {step.desc}
                </p>

                <div className="mt-12 flex items-center justify-between">
                   <span className="text-white/5 font-bold text-6xl tracking-tighter leading-none group-hover:text-primary/10 transition-colors">0{idx + 1}</span>
                   {idx < steps.length - 1 && (
                      <ChevronRight className="text-white/10 group-hover:text-primary/40 transition-all duration-500 translate-x-2" />
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowIThink;
