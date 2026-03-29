"use client";

import { useRef } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const containerRef = useRef(null);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-[100vh] py-40 px-6 bg-background flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Static gradient background — no canvas, no rAF loop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(168,85,247,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Subtle decorative circles */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full border border-primary/5 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full border border-pink-500/5 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Label */}
        <h2 className="text-primary font-bold text-xs uppercase tracking-[0.6em] mb-12">
          Initiate Connection
        </h2>

        {/* Main heading */}
        <h3
          className="text-white font-heading font-bold tracking-tighter leading-[0.85] mb-20"
          style={{ fontSize: "clamp(48px,10vw,120px)" }}
        >
          Let&apos;s Build
          <br />
          The{" "}
          <span
            className="italic"
            style={{
              background: "linear-gradient(90deg,#a855f7,#ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Future.
          </span>
        </h3>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-6 mb-24">
          {[
            {
              name: "GitHub",
              icon: Github,
              href: "https://github.com/agnibytes",
            },
            {
              name: "LinkedIn",
              icon: Linkedin,
              href: "https://www.linkedin.com/in/aaditya-tiwari-2b1996333",
            },
            {
              name: "Email",
              icon: Mail,
              href: "mailto:aaditya@example.com",
            },
          ].map((social) => (
            <Button
              key={social.name}
              asChild
              variant="outline"
              className="rounded-full px-10 py-8 text-lg font-bold border-white/10 bg-white/5 hover:bg-primary hover:text-white hover:border-primary transition-all duration-500 glass-morphism backdrop-blur-xl group"
            >
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <social.icon className="mr-3 w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                {social.name}
              </a>
            </Button>
          ))}
        </div>

        {/* Spline 3D embed */}
        <div className="w-full aspect-video rounded-[4rem] overflow-hidden border border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)] relative glass-morphism group">
          <iframe
            src="https://my.spline.design/xmaskcopycopy-XoNEWrrSgg7HsVkFCrZeVb04-q7A/"
            frameBorder="0"
            width="100%"
            height="100%"
            className="absolute inset-0 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
