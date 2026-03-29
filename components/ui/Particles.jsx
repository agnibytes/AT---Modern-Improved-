"use client";

import { useEffect, useRef } from "react";

export default function Particles({ color = "#ffffff", quantity = 50, staticity = 50, ease = 50 }) {
  const canvasRef = useRef(null);
  const context = useRef(null);
  const circles = useRef([]);
  const mouse = useRef({ x: 0, y: 0 });
  const canvasSize = useRef({ w: 0, h: 0 });
  const animationFrameId = useRef(null);
  const dpr = typeof window !== "undefined" ? window.devicePixelRatio : 1;

  useEffect(() => {
    if (canvasRef.current) {
      context.current = canvasRef.current.getContext("2d");
    }
    initCanvas();
    animate();
    window.addEventListener("resize", initCanvas);

    return () => {
      window.removeEventListener("resize", initCanvas);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const onMouseMove = (e) => {
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const { clientX, clientY } = e;
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      mouse.current.x = x * dpr;
      mouse.current.y = y * dpr;
    }
  };

  const initCanvas = () => {
    resizeCanvas();
    drawParticles();
  };

  const resizeCanvas = () => {
    if (canvasRef.current && context.current) {
      circles.current = [];
      canvasSize.current.w = canvasRef.current.offsetWidth * dpr;
      canvasSize.current.h = canvasRef.current.offsetHeight * dpr;
      canvasRef.current.width = canvasSize.current.w;
      canvasRef.current.height = canvasSize.current.h;
      context.current.scale(dpr, dpr);
    }
  };

  const circleParams = () => {
    const x = Math.floor(Math.random() * canvasSize.current.w);
    const y = Math.floor(Math.random() * canvasSize.current.h);
    const translateX = 0;
    const translateY = 0;
    const pSize = Math.floor(Math.random() * 2) + 0.1;
    const alpha = 0;
    const targetAlpha = parseFloat((Math.random() * 0.6 + 0.1).toFixed(1));
    const dx = (Math.random() - 0.5) * 0.2;
    const dy = (Math.random() - 0.5) * 0.2;
    const magnetism = 0.1 + Math.random() * 4;
    return { x, y, translateX, translateY, pSize, alpha, targetAlpha, dx, dy, magnetism };
  };

  const drawCircle = (circle, update = false) => {
    if (context.current) {
      const { x, y, translateX, translateY, pSize, alpha } = circle;
      context.current.translate(translateX, translateY);
      context.current.beginPath();
      context.current.arc(x, y, pSize, 0, 2 * Math.PI);
      context.current.fillStyle = `rgba(${hexToRgb(color)}, ${alpha})`;
      context.current.fill();
      context.current.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!update) {
        circles.current.push(circle);
      }
    }
  };

  const hexToRgb = (hex) => {
    hex = hex.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map((s) => s + s).join("");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  };

  const drawParticles = () => {
    for (let i = 0; i < quantity; i++) {
        const circle = circleParams();
        drawCircle(circle);
    }
  };

  const remapValue = (value, start1, stop1, start2, stop2) => {
    return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
  };

  const animate = () => {
    if (context.current) {
      context.current.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
      circles.current.forEach((circle, i) => {
        // Handle transparency transition
        const edge = [
            circle.x + circle.translateX - circle.pSize,
            canvasSize.current.w - circle.x - circle.translateX - circle.pSize,
            circle.y + circle.translateY - circle.pSize,
            canvasSize.current.h - circle.y - circle.translateY - circle.pSize,
        ];
        const closestEdge = Math.min(...edge);
        const remapClosestEdge = parseFloat(remapValue(closestEdge, 0, 20, 0, 1).toFixed(2));
        
        if (remapClosestEdge > 1) {
            circle.alpha += 0.02;
            if (circle.alpha > circle.targetAlpha) circle.alpha = circle.targetAlpha;
        } else {
            circle.alpha = circle.targetAlpha * remapClosestEdge;
        }

        circle.x += circle.dx;
        circle.y += circle.dy;
        circle.translateX += (mouse.current.x / (staticity / circle.magnetism) - circle.translateX) / ease;
        circle.translateY += (mouse.current.y / (staticity / circle.magnetism) - circle.translateY) / ease;

        if (
            circle.x < -circle.pSize || 
            circle.x > canvasSize.current.w + circle.pSize ||
            circle.y < -circle.pSize ||
            circle.y > canvasSize.current.h + circle.pSize
        ) {
            circles.current[i] = circleParams();
            circles.current[i].alpha = 0;
        } else {
            drawCircle(circle, true);
        }
      });
    }
    animationFrameId.current = window.requestAnimationFrame(animate);
  };

  return (
    <div className="absolute inset-0 -z-10" onMouseMove={onMouseMove}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
