"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";

const SKILLS = [
  { name: "React", color: "#ffffff" },
  { name: "Next.js", color: "#ffffff" },
  { name: "GSAP", color: "#ffffff" },
  { name: "Three.js", color: "#ffffff" },
  { name: "Python", color: "#ffffff" },
  { name: "Node.js", color: "#ffffff" },
  { name: "Tailwind", color: "#ffffff" },
  { name: "TypeScript", color: "#ffffff" }
];

function SkillNode({ name, color, position, speed }) {
  const ref = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(time * speed + position[0]) * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <Text
          fontSize={0.12}
          color={color}
          opacity={0.4}
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </mesh>
    </Float>
  );
}

function SoftOrb() {
  const mesh = useRef();
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    mesh.current.rotation.y = time * 0.1;
  });

  return (
    <Sphere ref={mesh} args={[1, 64, 64]}>
      <MeshDistortMaterial
        color="#ffffff"
        speed={2}
        distort={0.2}
        radius={1}
        opacity={0.03}
        transparent
        roughness={0}
      />
    </Sphere>
  );
}

export default function CodeIntelligence() {
  const nodes = useMemo(() => {
    return SKILLS.map((skill, i) => {
      const angle = (i / SKILLS.length) * Math.PI * 2;
      const radius = 2.2;
      const pos = [
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0
      ];
      
      return {
        ...skill,
        position: pos,
        speed: 0.3 + Math.random() * 0.5
      };
    });
  }, []);

  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <SoftOrb />
        {nodes.map((node, i) => (
          <SkillNode key={i} {...node} />
        ))}
      </Canvas>
    </div>
  );
}

