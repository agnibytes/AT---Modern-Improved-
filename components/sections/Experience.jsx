"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { GitMerge, Rocket, Cpu, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    role: "Hackathon Champion",
    org: "Global AI Summit",
    date: "Dec 2023",
    icon: Rocket,
    desc: "Competed with elite teams to build a decentralized energy marketplace. Awarded for innovation in smart contract architecture and real-time telemetry visualization.",
    color: "#8a2be2",
    image: "/assets/exp1.jpg",
  },
  {
    role: "Architectural Lead",
    org: "Open Source Ecosystem",
    date: "2023 - Present",
    icon: GitMerge,
    desc: "Designing high-performance components for cinematic design systems. Established new standards for WebGL integration and fluid spatial micro-interactions.",
    color: "#00f2ff",
    image: "/assets/exp2.jpg",
  },
  {
    role: "Systems Designer",
    org: "Innovation Lab",
    date: "2022 - 2023",
    icon: Cpu,
    desc: "Led a research initiative focused on edge computing and distributed systems. Built highly interactive prototypes translating complex data into usable insights.",
    color: "#ec4899",
    image: "/assets/exp3.jpg",
  },
];

// Individual card — owns its own scroll reference so opacity/scale
// is isolated and doesn't re-trigger siblings
const ExperienceCard = ({ exp, i, total }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Each card only watches its own position in the viewport
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Subtle scale-down as the card scrolls out of view (no opacity glitch)
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.96, 1, 1, 0.96]);

  return (
    <div
      ref={cardRef}
      className="relative w-full max-w-[1200px] mx-auto px-6 mb-12 last:mb-0"
    >
      <motion.div
        style={{ scale }}
        className="relative w-full rounded-[3rem] overflow-hidden border border-white/[0.08] shadow-[0_40px_100px_rgba(0,0,0,0.6)] bg-card/50 backdrop-blur-sm"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Card height */}
        <div className="h-[500px] md:h-[600px] flex flex-col justify-end p-10 md:p-20 relative">

          {/* Background image */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={exp.image}
              alt={exp.org}
              className="w-full h-full object-cover grayscale opacity-15 brightness-50 transition-all duration-700"
              style={{
                transform: isHovered ? "scale(1.04)" : "scale(1)",
                opacity: isHovered ? 0.25 : 0.15,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>

          {/* Big index watermark */}
          <div className="absolute top-10 right-12 text-white/[0.03] font-black text-[180px] leading-none select-none">
            0{i + 1}
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-10">
                <exp.icon size={16} className="text-primary" />
                <span className="text-white/60 text-[10px] font-bold uppercase tracking-[0.4em]">
                  {exp.org}
                </span>
              </div>

              <h3
                className="font-bold text-white tracking-tighter mb-6 leading-[1.1] font-heading"
                style={{ fontSize: "clamp(36px,5vw,72px)" }}
              >
                {exp.role}
              </h3>

              <p className="text-white/50 text-xl font-normal leading-relaxed max-w-2xl">
                {exp.desc}
              </p>
            </div>

            {/* Metadata */}
            <div className="flex flex-row md:flex-col items-center md:items-end gap-8 shrink-0">
              <div className="text-left md:text-right">
                <p className="text-primary/40 text-[10px] uppercase tracking-[0.5em] font-bold mb-2">
                  Timeline
                </p>
                <p className="text-white font-mono text-sm tracking-widest">{exp.date}</p>
              </div>

              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 cursor-pointer transition-all duration-300 group shadow-2xl">
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="bg-background relative pt-40 pb-32">

      {/* Header */}
      <div className="max-w-[1200px] mx-auto mb-20 px-6">
        <div className="flex items-center gap-6 mb-8">
          <div className="h-[1px] w-12 bg-primary/40" />
          <h2 className="text-primary/60 font-bold text-xs tracking-[0.6em] uppercase">
            Professional Journey
          </h2>
        </div>
        <h3
          className="text-white font-heading font-bold tracking-tighter leading-[0.9]"
          style={{ fontSize: "clamp(48px,8vw,88px)" }}
        >
          Evolution <span className="italic gradient-text">Paths.</span>
        </h3>
      </div>

      {/* Cards — plain vertical stack, no sticky */}
      <div className="relative w-full flex flex-col">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} exp={exp} i={i} total={experiences.length} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
