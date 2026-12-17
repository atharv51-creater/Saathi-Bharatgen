## theme.md — Design system / theme tokens

### Part 1 — Compact token summary

**Colors**
- `--primary`: `#2d5016` (deep green)
- `--primary-light`: `#4f8a28` (light green)
- `--accent`: `#d4af37` (gold)
- `--accent-deep`: `#b8921f` (gold deep)
- `--bg-light`: `#f5f5f5` (light background)
- `--glass-bg`: `rgba(255, 255, 255, 0.78)` (light glass)
- `--glass-card-bg`: `rgba(255, 255, 255, 0.88)` (light glass card)
- `--font-main`: `"Poppins", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif`

**Dark mode (`.dark`)**
- `--glass-bg`: `rgba(14, 23, 12, 0.82)`
- `--glass-card-bg`: `rgba(21, 33, 18, 0.88)`
- App bg: `#0c140a`, text: `slate-100`
- Glass card bg: `#152112`

**Typography**
- Base font family: `--font-main`
- Fluid hero title: `clamp(2.25rem, 4.4vw, 4.25rem)`, line-height 1.08
- Fluid section title: `clamp(1.625rem, 2.8vw, 2.5rem)`, line-height 1.2
- Fluid body: `clamp(1rem, 1.1vw, 1.125rem)`, line-height 1.65

**Spacing / radius / shadows**
- Cards: `rounded-2xl`, `p-6`, `shadow-sm`, border `border-slate-200/90`
- Buttons: `h-10`/`h-11`, `rounded-lg`/`rounded-xl`, `px-3`/`px-6`
- Focus ring: `outline: 3px solid #d4af37`, `outline-offset: 2px`
- Hover lift: `translateY(-6px)`, shadow `0 20px 28px -8px`
- Press bounce: `scale(0.97)`

**Breakpoints / grid**
- `sm`, `md`, `lg` (Tailwind defaults)
- StatStrip grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- ServicesGrid grid: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- GuideWorkspace grid: `grid-cols-1 lg:grid-cols-3`

### Part 2 — Raw source dumps

#### style.css (globals)
```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --primary: #2d5016;
  --primary-light: #4f8a28;
  --accent: #d4af37;
  --accent-deep: #b8921f;
  --bg-light: #f5f5f5;
  --glass-bg: rgba(255, 255, 255, 0.78);
  --glass-card-bg: rgba(255, 255, 255, 0.88);
  --font-main: "Poppins", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif;
}

.dark {
  --glass-bg: rgba(14, 23, 12, 0.82);
  --glass-card-bg: rgba(21, 33, 18, 0.88);
}

html {
  font-family: var(--font-main);
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-main);
  margin: 0;
}

/* Fluid typography */
.fluid-hero-title {
  font-size: clamp(2.25rem, 4.4vw, 4.25rem);
  line-height: 1.08;
  text-wrap: balance;
}

.fluid-section-title {
  font-size: clamp(1.625rem, 2.8vw, 2.5rem);
  line-height: 1.2;
  text-wrap: balance;
}

.fluid-body {
  font-size: clamp(1rem, 1.1vw, 1.125rem);
  line-height: 1.65;
}

/* Glass surfaces */
.glass-header {
  background: var(--glass-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.glass-card {
  background: var(--glass-card-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

/* Hover lift micro-interaction */
.hover-lift {
  transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 220ms cubic-bezier(0.16, 1, 0.3, 1),
    border-color 220ms cubic-bezier(0.16, 1, 0.3, 1);
}

.hover-lift:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 28px -8px rgba(15, 23, 42, 0.12);
}

.dark .hover-lift:hover {
  box-shadow: 0 20px 28px -8px rgba(0, 0, 0, 0.45);
}

/* Press micro-interaction */
.press-bounce {
  transition: transform 140ms cubic-bezier(0.16, 1, 0.3, 1),
    background-color 180ms ease,
    border-color 180ms ease;
}

.press-bounce:active {
  transform: scale(0.97);
}

/* Mega menu animation */
.mega-menu {
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity 220ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 220ms cubic-bezier(0.16, 1, 0.3, 1),
    visibility 220ms;
}

.group:hover .mega-menu,
.group:focus-within .mega-menu,
.mega-menu.mega-menu-open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

/* Stat card bottom accents */
.stat-card-border-green {
  border-bottom: 4px solid #2d5016;
}

.dark .stat-card-border-green {
  border-bottom: 4px solid #65a832;
}

.stat-card-border-gold {
  border-bottom: 4px solid #d4af37;
}

/* Kinetic typography word reveal */
@keyframes kineticWord {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-kinetic-word {
  display: inline-block;
  opacity: 0;
  animation: kineticWord 550ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* View transition */
@keyframes viewFadeSlide {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-view-enter {
  animation: viewFadeSlide 280ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Scroll reveal */
.scroll-reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 500ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
}

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Skeleton shimmer */
@keyframes shimmerSlide {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.skeleton-shimmer {
  position: relative;
  overflow: hidden;
}

.skeleton-shimmer::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.55),
    transparent
  );
  animation: shimmerSlide 1.3s infinite;
}

.dark .skeleton-shimmer::after {
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.08),
    transparent
  );
}

/* Heart / bookmark pulse */
@keyframes savePulse {
  0% { transform: scale(1); }
  45% { transform: scale(1.28); }
  100% { transform: scale(1); }
}

.animate-save-pulse {
  animation: savePulse 320ms cubic-bezier(0.16, 1, 0.3, 1);
}

/* Morphing emblem paths */
.emblem-ring {
  transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.brand-link:hover .emblem-ring {
  transform: rotate(45deg) scale(1.06);
}

/* Accessible focus rings */
:focus-visible {
  outline: 3px solid #d4af37;
  outline-offset: 2px;
}

/* Reduced motion compliance */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .animate-kinetic-word,
  .animate-view-enter,
  .scroll-reveal,
  .hover-lift,
  .press-bounce,
  .mega-menu,
  .emblem-ring,
  .animate-save-pulse {
    animation: none !important;
    transition: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .skeleton-shimmer::after { animation: none !important; }
}
```
