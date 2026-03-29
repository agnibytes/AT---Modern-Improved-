"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/ui/Magnetic";
import { ArrowRight, Globe } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import HeroParticles from "@/components/ui/HeroParticles";
import { Canvas } from "@react-three/fiber";

const WordRotation = () => {
    const words = ["Visionary", "Creative", "Strategic", "Innovative"];
    const [index, setIndex] = useState(0);
    const wordRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            gsap.to(wordRef.current, {
                y: -10,
                opacity: 0,
                duration: 0.5,
                onComplete: () => {
                    setIndex((prev) => (prev + 1) % words.length);
                    gsap.fromTo(wordRef.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 });
                }
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <span
            ref={wordRef}
            className="inline-block"
            style={{
                background: "linear-gradient(90deg,#a855f7,#ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                textShadow: "none",
                filter: "drop-shadow(0 0 20px rgba(168,85,247,0.35))"
            }}
        >
            {words[index]}
        </span>
    );
};

const Hero = () => {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Framer Motion 3D Hover Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    setMounted(true);
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1.4,
        stagger: 0.18,
        ease: "expo.out",
        clearProps: "all"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[110vh] w-full flex items-center justify-center lg:justify-end lg:pr-[8vw] pt-28 overflow-visible"
      id="hero"
    >
      {/* ── Background Layer ─────────────────────────────── */}
      <div className="absolute inset-0 z-0 bg-black">

        {/* 1. Hero image with subtle blur */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/assets/hero.jpg')`,
            filter: "blur(2px) brightness(0.55)",
            transform: "scale(1.04)", // prevents blur edge bleed
          }}
        />

        {/* 2. Dark gradient overlay for readability */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.75) 100%)"
          }}
        />

        {/* 3. Particles — background layer only, low opacity */}
        <div className="absolute inset-0 z-[2]" style={{ opacity: 0.25 }}>
          <Canvas camera={{ position: [0, 0, 15] }}>
            <HeroParticles count={500} />
          </Canvas>
        </div>
      </div>

      {/* ── Glass Card ───────────────────────────────────── */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative z-10 w-full max-w-[600px] px-6 lg:px-0"
        style={{ perspective: "2000px" }}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="hero-content w-full flex flex-col items-start relative overflow-visible rounded-[32px]"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            background: "rgba(20,10,35,0.65)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
            padding: "clamp(32px,4vw,56px)",
            borderRadius: "32px",
          }}
        >
          {/* Neon border accent */}
          <div className="absolute -inset-[1px] rounded-[33px] bg-gradient-to-tr from-purple-500/20 via-transparent to-pink-500/20 z-[-1] pointer-events-none" />

          {/* Tag */}
          <div className="mb-10 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-[10px] font-bold tracking-[0.5em] text-white/60 uppercase">
              AADITYA TIWARI — ARCHITECT
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-left select-none relative" style={{ marginBottom: "24px" }}>
            <span
              className="block font-bold leading-[1.1]"
              style={{ fontSize: "clamp(40px,5vw,56px)", marginBottom: "4px" }}
            >
              <WordRotation />
            </span>
            <span
              className="block font-black leading-[1] tracking-tighter text-white"
              style={{
                fontSize: "clamp(40px,8vw,82px)",
                color: "#ffffff",
                textShadow: "0 2px 30px rgba(0,0,0,0.4)"
              }}
            >
              Digital Legacy<span style={{ color: "#a855f7" }}>.</span>
            </span>
          </h1>

          {/* Paragraph */}
          <p
            className="text-left font-normal leading-relaxed tracking-wide"
            style={{
              color: "#C9C9D4",
              fontSize: "18px",
              lineHeight: "1.6",
              maxWidth: "540px",
              marginBottom: "36px",
            }}
          >
            Engineering high-performance creative ecosystems where structural logic meets immersive design.{" "}
            Specializing in AI-driven interfaces and modular systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-start w-full" style={{ gap: "16px" }}>
            {/* Primary */}
            <Magnetic strength={0.2}>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="group relative overflow-hidden transition-all active:scale-95"
                style={{
                  background: "white",
                  color: "black",
                  padding: "14px 26px",
                  borderRadius: "40px",
                  fontWeight: "600",
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  boxShadow: "0 0 0 0 rgba(168,85,247,0)",
                  transition: "transform 0.2s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(168,85,247,0.4)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 0 0 0 rgba(168,85,247,0)";
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Artifacts
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 -rotate-45 group-hover:rotate-0" />
                </span>
                {/* Hover gradient fill */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 translate-y-full group-hover:translate-y-0 transition-transform duration-400 pointer-events-none rounded-[40px]" />
                <span className="relative z-10 group-hover:text-white flex items-center gap-2 hidden">
                  Explore Artifacts <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </Magnetic>

            {/* Secondary — glass style */}
            <Magnetic strength={0.15}>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="group flex items-center gap-3 transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "white",
                  padding: "14px 26px",
                  borderRadius: "40px",
                  fontWeight: "600",
                  fontSize: "15px",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                <Globe className="w-4 h-4 text-purple-400 group-hover:rotate-12 transition-transform duration-300" />
                Connect
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
