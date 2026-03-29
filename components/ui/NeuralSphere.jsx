"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float } from "@react-three/drei";

export default function NeuralSphere() {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#a855f7"
          attach="material"
          distort={0.4}
          speed={4}
          roughness={0.2}
          metalness={0.8}
          wireframe={Math.random() > 0.95} // Occasional wireframe glitch
          emissive="#ff00d4"
          emissiveIntensity={0.2}
        />
      </Sphere>
      
      {/* Surrounding orbit particles */}
      <mesh>
          <sphereGeometry args={[1.8, 32, 32]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.03} />
      </mesh>
    </Float>
  );
}
