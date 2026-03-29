"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const lenis = useLenis(({ scroll }) => {
    setIsScrolled(scroll > 50);

    const sections = ["hero", "about", "projects", "skills", "experience", "contact"];
    const current = sections.find((section) => {
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      }
      return false;
    });
    if (current) setActiveSection(current);
  });

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Exp", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-in-out px-6 flex justify-center pointer-events-none",
          isScrolled ? "py-4" : "py-8"
        )}
      >
        <div
          className={cn(
            "flex items-center gap-10 px-8 py-3 rounded-full transition-all duration-700 ease-in-out pointer-events-auto border",
            isScrolled
              ? "glass-morphism shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10 backdrop-blur-2xl scale-95"
              : "bg-transparent border-transparent"
          )}
        >
          <a href="#hero" className="font-bold tracking-tighter text-2xl mr-4 hover:opacity-70 transition-opacity">
            AT<span className="text-white">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-10 font-bold text-[11px] uppercase tracking-[0.3em]">
            {navLinks.map((link) => (
              <li key={link.name} className="relative group">
                <a
                  href={link.href}
                  className={cn(
                    "transition-all duration-500 block py-1",
                    activeSection === link.href.slice(1)
                      ? "text-white"
                      : "text-white/20 hover:text-white"
                  )}
                >
                  {link.name}
                </a>
                {/* Refined Indicator */}
                <AnimatePresence>
                  {activeSection === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-white rounded-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="w-8 h-8 flex flex-col justify-center items-center gap-1.5 focus:outline-none relative z-[110]"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <motion.div 
                animate={isMenuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                className="w-6 h-[1.5px] bg-white transition-colors origin-center"
              />
              <motion.div 
                animate={isMenuOpen ? { opacity: 0, width: 0 } : { opacity: 1, width: "50%" }}
                className="h-[1.5px] bg-white transition-colors self-end"
              />
              <motion.div 
                animate={isMenuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                className="w-6 h-[1.5px] bg-white transition-colors origin-center"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[99] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center pointer-events-auto"
          >
            {/* Decorative grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px] pointer-events-none" />
            
            <nav className="relative z-10 flex flex-col items-center gap-2">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "text-5xl font-bold uppercase tracking-[0.15em] py-4 transition-colors duration-500",
                    activeSection === link.href.slice(1)
                      ? "text-white"
                      : "text-white/20 hover:text-[#ff00d4]"
                  )}
                >
                  {link.name}
                  {activeSection === link.href.slice(1) && (
                    <motion.div 
                      layoutId="mobile-indicator"
                      className="h-[2px] bg-[#ff00d4] mt-2 rounded-full"
                    />
                  )}
                </motion.a>
              ))}
            </nav>

            {/* Bottom decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-12 text-white/10 text-[10px] uppercase tracking-[0.6em] font-bold"
            >
              Aaditya Tiwari · Architecture
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
