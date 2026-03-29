"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { TorusKnot, Float } from "@react-three/drei";

export default function TorusNode() {
  const meshRef = useRef(null);
  const wireframeRef = useRef(null);

  useFrame((state) => {
    if (meshRef.current && wireframeRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * -0.1;
      wireframeRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      wireframeRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      {/* Inner solid core */}
      <TorusKnot ref={meshRef} args={[0.8, 0.25, 128, 32]}>
        <meshPhysicalMaterial
          color="#111111"
          metalness={1}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive="#9333ea"
          emissiveIntensity={0.3}
        />
      </TorusKnot>

      {/* Outer wireframe shell */}
      <TorusKnot ref={wireframeRef} args={[1, 0.1, 80, 20]} scale={1.2}>
        <meshBasicMaterial color="#ff00d4" wireframe transparent opacity={0.15} />
      </TorusKnot>
    </Float>
  );
}
