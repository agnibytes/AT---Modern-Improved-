"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random";

function ParticleField(props) {
  const ref = useRef();
  const [color, setColor] = useState("#ffffff");

  useEffect(() => {
    // Get primary color from CSS variable safely
    const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    if (primary) {
      setColor(`hsl(${primary})`);
    }
  }, []);

  const sphere = useMemo(() => {
    const data = random.inSphere(new Float32Array(1500), { radius: 1.5 });
    for (let i = 0; i < data.length; i++) {
        if (isNaN(data[i])) data[i] = 0;
    }
    return data;
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 30;
    ref.current.rotation.y -= delta / 45;
    
    if (state.pointer) {
        ref.current.rotation.x += (state.pointer.y * 0.005);
        ref.current.rotation.y += (state.pointer.x * 0.005);
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color={color}
          size={0.0015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

export default function BackgroundOrchestrator() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-20 transition-opacity duration-1000">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ParticleField />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-primary/5 pointer-events-none" />
    </div>
  );
}
