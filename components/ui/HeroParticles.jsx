"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function HeroParticles({ count = 1500 }) {
  const pointsRef = useRef(null);
  const mouse = useRef(new THREE.Vector2(0, 0));

  // Generate random positions and colors
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Create a dense cloud in the center, sparse on edges
      const r = 20 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y * 0.5; // Flatten the sphere into a disk
      positions[i * 3 + 2] = z;

      // Color palette: purple to magenta mix
      const isMagenta = Math.random() > 0.5;
      if (isMagenta) {
        color.setHSL(0.8 + Math.random() * 0.1, 0.8, 0.6 + Math.random() * 0.2); // Pink/Magenta
      } else {
        color.setHSL(0.7 + Math.random() * 0.1, 0.8, 0.6 + Math.random() * 0.3); // Purple
      }

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  // Track mouse directly
  useFrame((state) => {
    mouse.current.x = (state.pointer.x * state.viewport.width) / 2;
    mouse.current.y = (state.pointer.y * state.viewport.height) / 2;
    
    if (!pointsRef.current) return;

    // Slow continuous rotation
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;

    // Subtle parallax relative to mouse
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, state.pointer.x * 2, 0.05);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, state.pointer.y * 2, 0.05);

    // Animate individual points based on time
    const positions = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const x = positions[i3];
        const y = positions[i3 + 1];
        const z = positions[i3 + 2];

        // Add subtle wave motion to particles
        positions[i3 + 1] = y + Math.sin(state.clock.elapsedTime * 2 + x) * 0.01;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
