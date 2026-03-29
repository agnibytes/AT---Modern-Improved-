# Portfolio System Documentation

> Aaditya Tiwari — "Visionary Architect" Portfolio  
> Next.js 16 · GSAP · Framer Motion · Three.js · Lenis

---

## Architecture Overview

```
app/
├── layout.js          # Root layout — fonts, cursor, noise overlay
├── page.jsx           # Page orchestrator — preloader → blur reveal → sections
└── globals.css        # Design tokens, Tailwind layers, scrollbar, Lenis support

components/
├── Navbar.jsx         # Floating glassmorphism navigation bar
├── Preloader.jsx      # Cinematic 0→100% loading sequence
├── CursorFollower.jsx # Custom purple cursor
├── BackgroundOrchestrator.jsx  # Three.js particle field background
├── SmoothScroll.jsx   # Lenis wrapper (unused — ReactLenis used instead)
├── Footer.jsx         # Site footer with social links
├── sections/
│   ├── Hero.jsx       # Landing hero with glass card + word rotation
│   ├── About.jsx      # Profile portrait + narrative + floating HUD card
│   ├── Projects.jsx   # Horizontal scroll project stream + particle overlay
│   ├── Skills.jsx     # 3-card grid: 3D skill orb, terminal, commit heatmap
│   ├── Experience.jsx # Sticky-card stack with scroll-driven transitions
│   ├── HowIThink.jsx  # 4-step methodology cards
│   ├── Philosophy.jsx # Dual-panel "What Works?" vs "What Is Possible?"
│   ├── Recognition.jsx# Achievement spotlight with cursor-masked reveal
│   └── Contact.jsx    # CTA + social links + kaleidoscope + Spline embed
│   └── skills/
│       ├── CodeIntelligence.jsx  # Three.js floating skill labels
│       └── CommitRoutine.jsx     # GitHub-style contribution heatmap
└── ui/
    ├── ScrambleText.jsx    # Glitch/scramble text animation
    ├── Particles.jsx       # Canvas-based interactive particle field
    ├── Magnetic.jsx        # Magnetic hover effect for buttons
    ├── GridBackground.jsx  # CSS grid overlay (unused)
    ├── ShaderGradient.jsx  # Three.js shader gradient plane (unused)
    ├── Spotlight.jsx       # Mouse-following radial spotlight (unused)
    ├── badge.jsx           # Shadcn/ui Badge component
    ├── button.jsx          # Shadcn/ui Button component
    ├── card.jsx            # Shadcn/ui Card component
    ├── dialog.jsx          # Shadcn/ui Dialog component
    └── tabs.jsx            # Shadcn/ui Tabs component
```

---

## Loading System

**File:** `components/Preloader.jsx`

Handles the first animation sequence before the site becomes interactive.

### Behavior
1. Component mounts full-screen at `z-[9999]` with frosted glass background
2. A local variable sweeps `currentProgress` from 0 → 100 via `setInterval(35ms)`
3. Speed is dynamic: +2 per tick until 80%, then +1 per tick (creates a "prestige" deceleration)
4. Visual feedback: circular SVG ring, center percentage, gradient progress bar
5. On desktop: sticker icons spawn at mouse position every 250ms (floating Lucide icons)
6. Side panel shows large "Architectural Load" counter with slide-up number transitions
7. Bottom panel shows phase text: "Booting…" → "Linking Neural Grid…" → "Finalizing Experience…"
8. At 100%: GSAP animates the entire container to `opacity: 0` + `scale: 1.05` + `blur(40px)` over 1.2s
9. On complete: calls `onComplete()` callback which triggers the reveal sequence
10. Safety fallback: 5.5s timeout forces completion if progress hasn't reached 100

### Exit → Reveal Handoff
The parent (`page.jsx`) receives `onComplete`:
- Sets `loading = false` (removes preloader)
- Sets `isRevealing = true` (keeps content at `blur(80px)` + `scale(1.1)`)
- After 400ms delay, GSAP clears blur → `blur(0px)` + `scale(1)` over 1.5s
- Sets `isRevealing = false` when complete

---

## Custom Cursor

**File:** `components/CursorFollower.jsx`

Controls the mouse pointer visuals.

### Implementation
- Purple 8×8px circle positioned at `fixed top-0 left-0`
- Follows mouse via GSAP `gsap.to()` with `power3.out` easing at `duration: 0.8`
- Creates a smooth, lagging cursor trail effect
- Rendered in layout.js at `z-[9999]` above all content
- `pointer-events: none` ensures it doesn't block interactions

### Known Limitation
- Does not change state on hover over interactive elements (CSS `group-hover:scale-[2]` is ineffective because the cursor is not a child of any `group` element)

---

## Navigation

**File:** `components/Navbar.jsx`

Handles section routing and smooth scrolling.

### Implementation
- **Fixed position** with `z-[100]`, centered `rounded-full` pill container
- **Scroll-aware**: Uses Lenis `useLenis()` hook to detect scroll position
  - When `scroll > 50`: applies glassmorphism (`backdrop-blur-2xl`, border, shadow)
  - When at top: transparent, borderless
- **Active section tracking**: IntersectionObserver-style detection via bounding rect checks against each section ID
- **Active indicator**: Framer Motion `layoutId="nav-underline"` creates a smooth, spring-animated underline that slides between active items
- **Navigation method**: Standard anchor `<a href="#section">` links
- **Brand**: "AT." logo links to `#hero`

### Nav Links
| Label | Target | Maps to Section |
|-------|--------|-----------------|
| About | #about | About.jsx |
| Skills | #skills | Skills.jsx |
| Projects | #projects | Projects.jsx |
| Exp | #experience | Experience.jsx |
| Contact | #contact | Contact.jsx |

---

## Hero Section

**File:** `components/sections/Hero.jsx`

Main landing section with intro and animated elements.

### Layout
- Full-screen section with right-aligned glass card on hero background image
- Background: `/assets/hero.jpg` with gradient overlay (`from-black/20 via-black/25 to-black/35`)

### Content
- **Word rotation**: Cycles "Visionary" → "Creative" → "Strategic" → "Innovative" every 3s with GSAP slide-up/down
- **Hero title**: `[Rotating Word]` + "Architect." in `#ff00d4` with text shadow
- **Description**: "Crafting high-performance digital experiences…"
- **CTA buttons** (inside `<Magnetic>` wrappers):
  1. "Explore Work" → scrolls to `#projects`
  2. "Let's Connect" → scrolls to `#contact`

### Animations
- Staggered entrance: tag → heading → desc → buttons, GSAP timeline
- 3D tilt: glass card follows mouse via `rotateX/Y` GSAP
- Floating particles: 8 pink particles drifting vertically

---

## About Section

**File:** `components/sections/About.jsx`

### Layout
- 2-column grid: portrait (left) + narrative (right)
- Dark background `#050505` with radial dot grid overlay

### Content
- **Portrait**: `profile.png` with grayscale filter → color on hover
- **Floating HUD card**: "System Identity" with Core Discipline + Philosophy metadata
- **Narrative**: "Architecting Digital Legacy." heading + bio text with `#ff00d4` accents
- **Footer data**: Base (NAGPUR, IN) + Method (MINIMALIST)

### Animations
- `.about-animate` elements revealed via GSAP ScrollTrigger at `top 70%`
- Image parallax on scroll
- HUD card floats with GSAP `yoyo` animation

---

## Projects Section

**File:** `components/sections/Projects.jsx`

Displays project cards through a horizontal scroll-based transition system.

### Architecture
- Uses GSAP ScrollTrigger `pin: true` to create a horizontal scroll experience
- Container width: `(projects.length + 1) * 90vw`
- Each project card: `80vw × 80vh` with rounded corners

### Projects Data
1. **GitHub Architecture** — Open Source (TypeScript, Next.js, Turbo)
2. **Seva Setu Portal** — Social Platform (React, PostgreSQL, Node.js)
3. **Quantum State** — Software Library (JavaScript, Rust, WebAssembly)

### Features
- Particle field overlay via `<Particles>` component
- ScrambleText titles triggered on hover
- Image with grayscale→color transition on hover
- End-of-stream CTA with GitHub icon

---

## Skills Section

**File:** `components/sections/Skills.jsx`

### 3-Card Layout
1. **Code Intelligence** (Three.js): 3D floating skill labels orbiting a distorted sphere
2. **Terminal**: Typewriter effect cycling through messages ("Compiling visionary ideas…")
3. **Synaptic Grid** (CommitRoutine): 7×7 heatmap grid with hover effects

---

## Experience Section

**File:** `components/sections/Experience.jsx`

### Implementation
- Sticky card stack with GSAP ScrollTrigger
- Each card scales down, blurs, and translates up as the next card scrolls into position
- Central timeline SVG path animates `strokeDashoffset` on scroll
- 3 experiences with gradient overlays and Lucide icons

---

## HowIThink Section

**File:** `components/sections/HowIThink.jsx`

### Content
4 methodology steps: Deconstruct → Architect → Interface → Refine

### Layout
- 4-column grid with colored icon backgrounds and numbered sequence
- Cards animate in on scroll with GSAP stagger

---

## Philosophy Section

**File:** `components/sections/Philosophy.jsx`

### Content
Dual-panel contrast:
- **Left**: "Most ask: WHAT WORKS?" (conventional, muted)
- **Right**: "I ask: What Is Possible?" (prestige pink/purple `#ff00d4`)

### Features
- Particle underlay via `<Particles>` component
- ScrambleText on both panels, triggered on hover
- Grid line overlay for "architectural blueprint" aesthetic

---

## Recognition Section

**File:** `components/sections/Recognition.jsx`

### Content
- Student Parliament achievement with LinkedIn endorsement link
- Interactive cursor-masked image reveal (color follows mouse in a 150px circle)

---

## Contact System

**File:** `components/sections/Contact.jsx`

### Content
- "Let's Build The Future." CTA
- Social buttons: GitHub, LinkedIn, Email
- Kaleidoscope canvas animation (12-slice rotating Unsplash texture)
- Embedded Spline 3D element

---

## Animation Engine

### Libraries
| Library | Usage |
|---------|-------|
| GSAP | Timeline animations, ScrollTrigger, quickTo, card tilts |
| Framer Motion | AnimatePresence, motion components, layoutId transitions |
| Three.js / R3F | Background particles, skill orb, floating text labels |
| Lenis | Smooth scroll via `ReactLenis` wrapping the entire page |

### Animation Categories
1. **Page load**: GSAP timeline in Hero (tag → heading → desc → buttons)
2. **Scroll-triggered**: ScrollTrigger in About, Projects, Experience, HowIThink, Recognition
3. **Hover-driven**: ScrambleText, image ungrayscale, card descriptions, magnetic buttons
4. **Continuous**: Word rotation (3s), particles, kaleidoscope canvas, floating HUD, typewriter

---

## JSON Configuration

**File:** `components.json`

Currently used exclusively for Shadcn/UI component configuration:
```json
{
  "style": "new-york",
  "rsc": true,
  "tsx": false,
  "tailwind": { "config": "tailwind.config.js", "css": "app/globals.css" },
  "aliases": { "components": "@/components", "utils": "@/lib/utils" }
}
```

### Design Tokens (CSS Variables in `globals.css`)
- Background, foreground, card, popover, primary, secondary, destructive, muted, accent colors
- All in HSL format for dark mode override under `.dark` class
- Border radius: `--radius: 0.75rem`

---

## Deployment Notes

- **Framework**: Next.js 16.2.1 with Turbopack
- **CSS**: Tailwind CSS 3.4 with `tailwindcss-animate` plugin
- **Fonts**: Inter (body) + Space Grotesk (headings) via `next/font/google`
- **Build**: `npm run build` → `npm run start`
- **Dev**: `npm run dev` (Turbopack enabled by default)
