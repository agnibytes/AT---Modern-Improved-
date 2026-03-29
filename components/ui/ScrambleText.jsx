"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const chars = "!<>-_\\/[]{}—=+*^?#________";

export default function ScrambleText({ text, isHovered, color = "text-white", className }) {
  const [output, setOutput] = useState(text);
  const animationReq = useRef();
  const frame = useRef(0);
  const iteration = useRef(0);

  useEffect(() => {
    const animate = () => {
      frame.current++;
      
      if (isHovered) {
        setOutput(text);
        cancelAnimationFrame(animationReq.current);
        return;
      }

      // Slower, more intentional scramble (update every 3 frames)
      if (frame.current % 3 === 0) {
        const result = text.split("").map((char, index) => {
            if (char === " ") return " ";
            const shouldScramble = Math.sin(iteration.current * 0.1 + index) > -0.5;
            if (shouldScramble) {
              return chars[Math.floor(Math.random() * chars.length)];
            }
            return char;
        }).join("");
        
        setOutput(result);
        iteration.current++;
      }

      animationReq.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationReq.current);
  }, [text, isHovered]);

  return (
    <span className={cn("font-mono transition-colors duration-500", isHovered ? color : "text-white/40", className)}>
        {output}
    </span>
  );
}
