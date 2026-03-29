"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import HowIThink from "@/components/sections/HowIThink";
import Philosophy from "@/components/sections/Philosophy";
import Recognition from "@/components/sections/Recognition";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import BackgroundOrchestrator from "@/components/BackgroundOrchestrator";
import { ReactLenis } from "lenis/react";
import { cn } from "@/lib/utils";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);
  const contentRef = useRef(null);

  const handleLoadingComplete = React.useCallback(() => {
    setLoading(false);
    setIsRevealing(true);
    
    setTimeout(() => {
      // High-performance interstellar reveal
      gsap.to(contentRef.current, {
        opacity: 1,
        duration: 1.5,
        ease: "power2.out",
        onComplete: () => {
          setIsRevealing(false);
          // Refresh ScrollTrigger once the entire layout is visible
          ScrollTrigger.refresh();
        }
      });
    }, 300);
  }, []);

  // Global Section Reveal – fires ONCE, never reverses (prevents up-down glitch)
  useEffect(() => {
    if (loading) return;

    // Skip Experience and Contact – they manage their own scroll animations
    const skipIds = ["experience", "contact"];

    const sections = gsap.utils.toArray("section").filter(
      (s) => !skipIds.includes(s.id)
    );

    sections.forEach((section) => {
      const elements = section.querySelectorAll(".reveal-element");
      if (!elements.length) return;

      gsap.fromTo(
        elements,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            // 'none' on the last two → never reverses, no yo-yo
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, [loading]);

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      <div className="bg-black min-h-screen selection:bg-primary/30">
        <BackgroundOrchestrator />
        <Navbar />
        {loading && <Preloader onComplete={handleLoadingComplete} />}
        
        <div
          ref={contentRef}
          className={cn(
            loading ? "opacity-0 h-screen overflow-hidden" : ""
          )}
          style={{
            opacity: loading || isRevealing ? 0 : 1,
          }}
        >
          <main className="relative z-10 w-full overflow-x-hidden">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <HowIThink />
            <Philosophy />
            <Recognition />
            <Contact />
            <Footer />
          </main>
        </div>
      </div>
    </ReactLenis>
  );
}
