"use client";

import { useRef } from "react";
import { Activity, BrainCircuit, Network } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { Canvas } from "@react-three/fiber";

// 3D Components
import NeuralSphere from "@/components/ui/NeuralSphere";
import TorusNode from "@/components/ui/TorusNode";
import DataStream from "@/components/ui/DataStream";

const Skills = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px 0px" });

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.95 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    }),
  };

  return (
    <section ref={containerRef} id="skills" className="w-full py-40 px-6 lg:px-12 bg-background text-white overflow-hidden relative border-t border-white/[0.02]">
      {/* Ambient BG Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="reveal-element">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-primary to-transparent" />
              <h2 className="text-primary/60 font-bold text-xs tracking-[0.5em] uppercase">Core Capabilities</h2>
            </div>
            <h3 className="text-white font-heading font-bold text-[clamp(48px,8vw,88px)] tracking-tighter leading-[0.9] mb-4">
              Mastery <span className="text-white/20">&</span> Logic<span className="text-primary">.</span>
            </h3>
          </div>
          <p className="reveal-element max-w-sm text-white/50 text-base lg:text-lg font-normal leading-relaxed">
            A specialized stack focused on high-performance architecture, neural intelligence, and seamless user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Intelligence */}
          <motion.div 
             custom={0}
             initial="hidden"
             animate={isInView ? "visible" : "hidden"}
             variants={cardVariants}
             className="group relative h-[500px] lg:h-[600px] rounded-[3rem] overflow-hidden border border-white/[0.05] glass-morphism backdrop-blur-3xl flex flex-col transition-all duration-700 hover:border-primary/30"
          >
             {/* 3D Canvas */}
             <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-100 transition-opacity duration-1000">
                <Canvas camera={{ position: [0, 0, 4] }} dpr={[1, 2]}>
                   <ambientLight intensity={0.5} />
                   <directionalLight position={[10, 10, 5]} intensity={1} />
                   <NeuralSphere />
                </Canvas>
             </div>
             
             {/* Content Overlay */}
             <div className="relative z-10 p-10 flex flex-col h-full bg-gradient-to-b from-black/60 via-transparent to-black/80">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 backdrop-blur-xl">
                      <BrainCircuit className="w-5 h-5 text-primary" />
                   </div>
                   <h4 className="text-2xl font-bold tracking-tight font-heading">Intelligence</h4>
                </div>
                
                <div className="mt-auto">
                   <p className="text-white/60 text-base leading-relaxed mb-6 font-normal">
                     Implementing neural architectures, LLM integrations, and predictive data modeling to create systems that adapt and think.
                   </p>
                   <div className="flex flex-wrap gap-2 uppercase tracking-widest text-[10px] font-bold text-primary">
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">Python</span>
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">TensorFlow</span>
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">PyTorch</span>
                   </div>
                </div>
             </div>
          </motion.div>

          {/* Card 2: Architecture */}
          <motion.div 
             custom={1}
             initial="hidden"
             animate={isInView ? "visible" : "hidden"}
             variants={cardVariants}
             className="group relative h-[500px] lg:h-[600px] rounded-[3rem] overflow-hidden border border-white/[0.05] glass-morphism backdrop-blur-3xl flex flex-col transition-all duration-700 hover:border-primary/30"
          >
             <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-100 transition-opacity duration-1000">
                <Canvas camera={{ position: [0, 0, 3] }} dpr={[1, 2]}>
                   <ambientLight intensity={0.5} />
                   <pointLight position={[10, 10, 10]} />
                   <TorusNode />
                </Canvas>
             </div>
             
             <div className="relative z-10 p-10 flex flex-col h-full bg-gradient-to-b from-black/60 via-transparent to-black/80">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 backdrop-blur-xl">
                      <Network className="w-5 h-5 text-primary" />
                   </div>
                   <h4 className="text-2xl font-bold tracking-tight font-heading">Systems</h4>
                </div>
                
                <div className="mt-auto">
                   <p className="text-white/60 text-base leading-relaxed mb-6 font-normal">
                     Designing scalable distributed systems, secure APIs, and robust cloud infrastructure capable of handling planetary-scale traffic.
                   </p>
                   <div className="flex flex-wrap gap-2 uppercase tracking-widest text-[10px] font-bold text-primary">
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">Go</span>
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">Docker</span>
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">Kubernetes</span>
                   </div>
                </div>
             </div>
          </motion.div>

          {/* Card 3: Experience */}
          <motion.div 
             custom={2}
             initial="hidden"
             animate={isInView ? "visible" : "hidden"}
             variants={cardVariants}
             className="group relative h-[500px] lg:h-[600px] rounded-[3rem] overflow-hidden border border-white/[0.05] glass-morphism backdrop-blur-3xl flex flex-col transition-all duration-700 hover:border-primary/30"
          >
             <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-80 transition-opacity duration-1000 bg-black">
                <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
                   <DataStream count={300} />
                </Canvas>
             </div>
             
             <div className="relative z-10 p-10 flex flex-col h-full bg-gradient-to-b from-black/60 via-transparent to-black/80">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 backdrop-blur-xl">
                      <Activity className="w-5 h-5 text-primary" />
                   </div>
                   <h4 className="text-2xl font-bold tracking-tight font-heading">Interface</h4>
                </div>
                
                <div className="mt-auto">
                   <p className="text-white/60 text-base leading-relaxed mb-6 font-normal">
                     Crafting cinematic, lightning-fast interfaces heavily reliant on cutting-edge WebGL, GPU acceleration, and physics-based animations.
                   </p>
                   <div className="flex flex-wrap gap-2 uppercase tracking-widest text-[10px] font-bold text-primary">
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">React</span>
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">Three.js</span>
                      <span className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10">GSAP</span>
                   </div>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
