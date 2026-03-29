"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    p.x *= uResolution.x / uResolution.y;

    float d = length(p);
    
    // Create animated noise/blobs
    float noise = sin(p.x * 2.0 + uTime) * 0.5 + 0.5;
    noise += cos(p.y * 3.0 - uTime * 0.8) * 0.4;
    
    // Color palette (Purple, Pink, Black)
    vec3 color1 = vec4(0.54, 0.17, 0.89, 1.0).rgb; // Purple
    vec3 color2 = vec4(0.93, 0.28, 0.60, 1.0).rgb; // Pink
    vec3 color3 = vec3(0.0, 0.0, 0.0); // Black

    vec3 finalColor = mix(color3, color1, noise * 0.4);
    finalColor = mix(finalColor, color2, (1.0 - d) * 0.3 * noise);
    
    // Add subtle grain
    float grain = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453) * 0.05;
    finalColor += grain;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const ShaderPlane = () => {
  const meshRef = useRef();
  const { size } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(size.width, size.height) }
  }), [size]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

const HeroShader = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ShaderPlane />
      </Canvas>
    </div>
  );
};

export default HeroShader;
