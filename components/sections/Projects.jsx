"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { ExternalLink, Github, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrambleText from "@/components/ui/ScrambleText";
import Particles from "@/components/ui/Particles";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "GitHub Architecture",
    category: "Open Source",
    description:
      "A comprehensive ecosystem of open-source tools and architectural experiments focused on scalability and developer experience.",
    stack: ["TypeScript", "Next.js", "Turbo"],
    image: "/assets/github_minimal.png",
    live: "https://github.com/agnibytes",
    github: "https://github.com/agnibytes",
    color: "#8a2be2",
  },
  {
    title: "Seva Setu Portal",
    category: "Social Platform",
    description:
      "A minimalist digital bridge connecting social resources with community needs, prioritizing accessibility and fluid navigation.",
    stack: ["React", "PostgreSQL", "Node.js"],
    image: "/assets/sevasetu_minimal.png",
    live: "https://seva-setu-zeta.vercel.app/",
    github: "https://github.com/agnibytes",
    color: "#ec4899",
  },
  {
    title: "Quantum State",
    category: "Software Library",
    description:
      "A sophisticated state management solution designed for distributed systems, offering mathematical precision and zero-latency updates.",
    stack: ["JavaScript", "Rust", "WebAssembly"],
    image: "/assets/quantum_minimal.png",
    live: "#",
    github: "#",
    color: "#a855f7",
  },
];

const categories = ["All", "Open Source", "Social Platform", "Software Library"];

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    // Small delay to ensure DOM is fully painted and Lenis is ready
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        // Total horizontal distance to scroll
        const totalScrollWidth = track.scrollWidth - window.innerWidth;

        // GSAP pin + horizontal scroll driven by vertical scroll
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${totalScrollWidth}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(track, {
              x: -self.progress * totalScrollWidth,
              force3D: true,
            });
          },
        });

        return () => st.kill();
      }, sectionRef);

      return () => ctx.revert();
    }, 400);

    return () => clearTimeout(timer);
  }, [filteredProjects]);

  return (
    <section ref={sectionRef} id="projects" className="relative bg-background">
      {/* Filtering Tabs — stays visible above the pinned layer */}
      <div className="absolute top-8 left-0 right-0 z-[60] flex justify-center pointer-events-none">
        <div className="flex gap-2 p-1.5 glass-morphism rounded-full pointer-events-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                activeCategory === cat
                  ? "bg-white text-black"
                  : "text-white/40 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal track — NO sticky, NO overflow-hidden here */}
      <div
        ref={trackRef}
        className="flex items-stretch will-change-transform"
        style={{
          // Fixed height so it doesn't collapse; ScrollTrigger controls x
          height: "100vh",
          // Wide enough for header + cards + end CTA
          width: `${85 + filteredProjects.length * 80 + 60}vw`,
        }}
      >
        {/* ── Header slide ── */}
        <div
          className="shrink-0 flex items-center px-12 md:px-32"
          style={{ width: "85vw" }}
        >
          <div className="max-w-4xl">
            <div className="flex items-center gap-6 mb-12">
              <div className="h-[1px] w-20 bg-primary/40" />
              <h2 className="text-primary font-bold text-[11px] tracking-[0.8em] uppercase leading-none">
                Curation
              </h2>
            </div>

            <h3 className="text-white font-bold text-[clamp(60px,12vw,140px)] tracking-tighter leading-[0.8] mb-16">
              Selected
              <br />
              <span className="italic text-white/40">
                Artifacts<span className="text-primary">.</span>
              </span>
            </h3>

            <p className="max-w-xl text-white/50 text-xl font-normal leading-relaxed border-l border-primary/20 pl-12 hover:border-primary transition-colors duration-700">
              A high-fidelity collection of architectural engineering and modular
              system design. Every artifact represents a milestone in structural
              logic.
            </p>
          </div>
        </div>

        {/* ── Project cards ── */}
        {filteredProjects.map((project, index) => (
          <div
            key={project.title}
            className="shrink-0 flex items-center"
            style={{ width: "80vw", padding: "0 2.5vw" }}
            onMouseEnter={() => setHoveredProject(index)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <Dialog>
              <DialogTrigger asChild>
                <div className="group relative w-full h-[75vh] bg-card border border-white/5 rounded-[3rem] overflow-hidden transition-all duration-1000 hover:border-primary/30 shadow-[0_0_100px_rgba(0,0,0,0.5)] cursor-pointer">
                  {/* Image Layer */}
                  <div className="absolute inset-0 overflow-hidden opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-1000">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
                  </div>

                  {/* Content Overlay */}
                  <div className="relative h-full flex flex-col justify-end p-16 md:p-24">
                    <div className="mb-8">
                      <div className="flex items-center gap-4 mb-8">
                        <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-bold">
                          {project.category}
                        </span>
                        <div className="h-[1px] w-12 bg-white/10" />
                      </div>

                      <h3 className="text-[clamp(48px,6vw,96px)] font-bold text-white tracking-tighter mb-10 leading-none">
                        <ScrambleText
                          text={project.title}
                          isHovered={hoveredProject === index}
                          className="transition-all duration-700"
                        />
                      </h3>

                      <div className="flex flex-wrap gap-3 mb-12 opacity-80">
                        {project.stack.map((s) => (
                          <Badge
                            key={s}
                            variant="outline"
                            className="border-white/10 bg-white/5 text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full text-white/60"
                          >
                            {s}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-6 items-center">
                        <Button
                          variant="default"
                          className="rounded-full px-12 h-14 text-sm font-bold uppercase tracking-widest shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
                        >
                          Investigate <ArrowRight className="ml-4 w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-16 right-16 text-white/[0.03] font-black text-[clamp(100px,15vw,250px)] tracking-tighter leading-none pointer-events-none group-hover:text-primary/5 transition-all duration-1000">
                    0{index + 1}
                  </div>
                </div>
              </DialogTrigger>

              <DialogContent className="max-w-6xl h-[85vh] bg-black/95 backdrop-blur-3xl border-white/10 p-0 overflow-hidden flex flex-col items-stretch rounded-[2rem]">
                <div className="grid lg:grid-cols-2 h-full">
                  <div className="relative h-full overflow-hidden bg-zinc-900 border-r border-white/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-16 flex flex-col justify-center bg-black/40">
                    <Badge className="w-fit mb-8 bg-primary/20 text-primary border-primary/30 uppercase tracking-[0.4em] px-4 py-1.5 rounded-full text-[10px] font-bold">
                      {project.category}
                    </Badge>
                    <DialogTitle className="text-6xl font-bold tracking-tighter text-white mb-8">
                      {project.title}
                    </DialogTitle>
                    <p className="text-white/60 text-xl font-normal leading-relaxed mb-12 max-w-lg">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-3 mb-16">
                      {project.stack.map((s) => (
                        <Badge
                          key={s}
                          variant="outline"
                          className="text-white/40 border-white/10 px-4 py-1.5 rounded-full"
                        >
                          {s}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button asChild variant="neon" size="lg" className="flex-1 rounded-full">
                        <a
                          href={project.live}
                          target="_blank"
                          className="flex items-center justify-center gap-2"
                        >
                          Live Demo <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="lg" className="flex-1 rounded-full">
                        <a
                          href={project.github}
                          target="_blank"
                          className="flex items-center justify-center gap-2"
                        >
                          GitHub <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                <DialogClose className="absolute right-8 top-8 rounded-full p-3 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all">
                  <X className="w-6 h-6" />
                </DialogClose>
              </DialogContent>
            </Dialog>
          </div>
        ))}

        {/* ── End CTA ── */}
        <div
          className="shrink-0 flex flex-col items-center justify-center p-20 cursor-default"
          style={{ width: "60vw" }}
        >
          <a
            href="https://github.com/agnibytes"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-16 p-24 rounded-full border border-white/5 hover:border-primary/40 transition-all duration-1000 group bg-white/[0.01] relative block"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <Github
              size={80}
              className="text-white/5 group-hover:text-primary transition-all relative z-10"
            />
          </a>
          <h4 className="text-white/20 text-sm italic font-light tracking-wide mb-4 uppercase tracking-[0.4em]">
            Architecture continues at
          </h4>
          <span className="text-white/40 text-[12px] uppercase tracking-[1.2em] font-bold text-center hover:text-white transition-colors duration-700">
            Repository Portal
          </span>
        </div>
      </div>

      {/* Minimal particle layer for atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Particles color="#ffffff" quantity={80} staticity={20} />
      </div>
    </section>
  );
}
