"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    gsap.set(follower, { xPercent: -50, yPercent: -50 });

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    const handleLinkHover = (e) => {
      const isSelectable = e.target.closest('a, button, [role="button"], .interactive');
      if (isSelectable) {
        gsap.to([cursor, follower], {
          scale: 2.5,
          duration: 0.5,
          ease: "power3.out",
        });
        gsap.to(follower, {
            opacity: 0.15,
            duration: 0.5
        });
      } else {
        gsap.to([cursor, follower], {
          scale: 1,
          duration: 0.5,
          ease: "power3.out",
        });
        gsap.to(follower, {
            opacity: 0.3,
            duration: 0.5
        });
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleLinkHover);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleLinkHover);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-12 h-12 border border-primary/30 rounded-full pointer-events-none z-[9998] opacity-30 flex items-center justify-center backdrop-blur-[2px]"
      >
        <div className="w-1 h-1 bg-primary/20 rounded-full blur-[2px]" />
      </div>
    </>
  );
}
