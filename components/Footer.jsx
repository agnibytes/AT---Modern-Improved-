import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-24 px-6 bg-background border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(var(--primary-rgb),0.05),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16 relative z-10">
        <div className="text-center md:text-left">
           <div className="text-4xl font-heading font-black tracking-tighter mb-6 group cursor-default">
              AT<span className="text-primary group-hover:text-white transition-colors duration-500">.</span>
           </div>
           <p className="text-white/30 text-sm max-w-sm leading-relaxed font-light">
              Synthesizing logic and creativity to build the next generation of digital interfaces. Designed for the high-end visionary.
           </p>
        </div>

        <div className="flex gap-10">
           {[
             { Icon: Github, href: "https://github.com/agnibytes", label: "GitHub" },
             { Icon: Linkedin, href: "https://linkedin.com/in/aadityartiwari", label: "LinkedIn" },
             { Icon: Mail, href: "mailto:aaditya@example.com", label: "Email" },
             { Icon: Twitter, href: "https://x.com/agnibytes", label: "Twitter" },
           ].map(({ Icon, href, label }, i) => (
              <a 
                key={i} 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white/20 hover:text-primary transition-all duration-500 hover:scale-125 hover:-translate-y-1 block"
                aria-label={label}
              >
                 <Icon size={22} strokeWidth={1.5} />
              </a>
           ))}
        </div>

        <div className="flex flex-col items-center md:items-end gap-3 text-right">
          <div className="text-white/10 text-[10px] uppercase tracking-[0.5em] font-bold">
             © 2026 Aaditya Tiwari
          </div>
          <div className="text-primary/40 text-[9px] uppercase tracking-[0.3em] font-medium">
             Visionary Architect • Edition 1.0
          </div>
        </div>
      </div>
    </footer>
  );
}
