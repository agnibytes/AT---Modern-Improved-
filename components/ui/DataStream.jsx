"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float } from "@react-three/drei";

export default function DataStream({ count = 200 }) {
  const linesRef = useRef(null);

  const { positions, randoms } = useMemo(() => {
    const positions = new Float32Array(count * 6); // Line start and end
    const randoms = new Float32Array(count); // Random speed factors

    for (let i = 0; i < count; i++) {
      // Cylinder distribution along Z axis
      const theta = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 1.5;
      
      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;
      const z = (Math.random() - 0.5) * 10;
      
      const length = 0.2 + Math.random() * 0.8;

      positions[i * 6] = x;
      positions[i * 6 + 1] = y;
      positions[i * 6 + 2] = z;

      positions[i * 6 + 3] = x;
      positions[i * 6 + 4] = y;
      positions[i * 6 + 5] = z - length; // Streak length

      randoms[i] = 0.5 + Math.random() * 1.5; // Speed multiplier
    }

    return { positions, randoms };
  }, [count]);

  useFrame((state, delta) => {
    if (!linesRef.current) return;
    
    // Rotate the entire tunnel slowly
    linesRef.current.rotation.z = state.clock.elapsedTime * 0.1;

    // Move particles forward
    const array = linesRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
        const speed = randoms[i] * 15 * delta;
        
        // Move Z
        array[i * 6 + 2] += speed; 
        array[i * 6 + 5] += speed;

        // Reset if past camera
        if (array[i * 6 + 2] > 5) {
            array[i * 6 + 2] -= 10;
            array[i * 6 + 5] -= 10;
        }
    }
    linesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <Float speed={1} rotationIntensity={0} floatIntensity={0.5}>
        <lineSegments ref={linesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={count * 2}
              array={positions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial attach="material" color="#a855f7" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
        </lineSegments>
    </Float>
  );
}
