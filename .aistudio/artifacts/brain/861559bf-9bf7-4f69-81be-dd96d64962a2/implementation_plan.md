# Saathi — Accessible Civic & Assistive Support Portal

Redesigns the Saathi assistive-help application using the visual grammar of the Desa Digital Premium Portal—deep forest green, warm gold, frosted glass surfaces, overlapping stat cards, interactive data visualizations, and fluid motion—tailored for persons with disabilities seeking everyday guidance in English, Hindi, and Marathi.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> All core product, language, and theme decisions were confirmed during clarification and govern this plan.

- **Confirmed Domain Adaptation**: Transform the Desa Digital portal architecture (sticky glass header with mega-menu, full-viewport hero, 4 overlapping stat cards, 2-column analytics section, 6-card services grid, and 4-column dark footer) into **Saathi Assistive Support**, replacing civic placeholder copy and external map/telemetry widgets with real disability-support guides, interactive search, communication cards, and `112` emergency access.
- **Confirmed Language Strategy**: Provide a full **English / Hindi (`EN | हिं`)** interface toggle for all navigation, headings, stats, and labels, while keeping **English, Hindi (`हिन्दी`), and Marathi (`मराठी`)** selectable for guide search queries and returned answers.
- **Confirmed Theme & Motion Scope**: Support full **Light and Dark mode** switching (persisted locally with zero contrast regressions) alongside rich scroll/hover/SVG/shimmer animations that automatically respect `prefers-reduced-motion`.

---

## 1. Overview & Core Concept

- **What It Does**: Lets users describe an everyday accessibility challenge in their own words (in English, Hindi, or Marathi), filter by life area (*Home*, *Outside*, *Bank & Hospital*, *Study & Work*), and immediately receive actionable step-by-step guidance, recommended assistive aids, a large high-contrast **"Show Others" communication card** with optional text-to-speech playback, and saved bookmarks.
- **Target Audience / Persona**: Persons with motor, visual, hearing, or cognitive disabilities, their caregivers, and family members across urban and rural India accessing the portal on phones, tablets, or desktop browsers.
- **Key Value**: Pairs warm, institutional visual dignity and fluid modern interaction with practical zero-friction accessibility—large readable communication cards, instant multilingual search, and one-tap emergency `112` help.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Immediate Help Search (Hero Workspace)**: Users land on a full-viewport hero containing a bilingual headline and the integrated Saathi Search Bar. Users type a problem (or pick a quick-prompt chip), optionally select a category and answer language (`EN`, `HI`, `MR`), and submit. Shimmer skeleton cards appear while the backend scores results, then fade/slide into structured result cards.
2. **Guided Exploration & Category Filtering**: Users click any of the **4 Stat Cards**, the **Header Mega-Menu** links, the **Interactive Doughnut Chart segments**, or the **6 Quick-Help Category Cards** to smoothly scroll to and filter the guide directory by category (*Home*, *Outside*, *Bank & Hospital*, *Study & Work*).
3. **In-Person Communication & Bookmarking**: On any guide card, users can tap **Copy Phrase**, **Read Aloud** (browser speech synthesis in the active language), or **Save Guide** (persisted locally in browser storage and accessible from a Saved Guides drawer/view).
4. **Emergency Support**: A compact, high-contrast **Emergency 112** action remains reachable within thumb range on mobile (respecting the $\le 15\%$ sticky height cap) and opens quick emergency call and ready-to-show phrases.

### Visual Identity & Theme
- **Aesthetic Direction**: Institutional warmth and dignified civic clarity—inspired by the Desa Digital Premium Portal's forest-and-gold editorial authority, adapted with generous whitespace, calm surface contrast, and high-legibility accessibility.
- **Color Palette & Dual-Theme Tokens**:
  - **60% Neutral Canvas**: Light `#f5f5f5` / `#fafaf8` (`--bg-canvas`), Dark `#0c140a` (`--bg-canvas`)
  - **30% Structural Surfaces**: Frosted glass & elevated cards—Light `#ffffff` / `rgba(255,255,255,0.82)` with `1px solid rgba(16,42,67,0.08)`, Dark `#152112` / `rgba(21,33,18,0.84)` with `1px solid rgba(255,255,255,0.10)`
  - **10% Accent Budget**: Primary Forest Green `#2d5016` (Light) / `#4f8a28` (Dark for $\ge 4.5:1$ WCAG AA text contrast), Warm Gold `#d4af37` / `#b8921f` for active highlights, card bottom accents, and primary calls to action, plus Crimson `#b00020` reserved strictly for the Emergency `112` action.
  - **Dual-Theme Safety**: Declare `@custom-variant dark (&:where(.dark, .dark *));` with complete light/dark surface, border, and text pairs across every wrapper, header, card, input, and chart label.
- **Typography & Hierarchy**:
  - **Font Pairing (2+1 Rule)**: `Poppins` for headings and UI controls paired with `Noto Sans Devanagari` for crisp Hindi and Marathi script rendering, plus `tabular-nums` for all counters, percentages, and match scores.
  - **Fluid Type Scale**: Hero headline scales smoothly with `clamp(2.25rem, 4.5vw, 4.25rem)` and `text-wrap: balance`; section headings use `clamp(1.5rem, 2.5vw, 2.5rem)`; body copy stays `1rem–1.125rem` (`16px–18px`) with `1.6` line height for comfortable reading.
- **Spatial Math & Component Structure**:
  - Clean 3-zone sticky glass header (`h-16` / `64px`): single-line brand wordmark (`Saathi` / `साथी`) on the left, concise single-line navigation links with category mega-menu in the center, and compact controls (interface language toggle `EN | हिं`, light/dark theme toggle, and Saved Guides trigger) on the right.
  - Single-level card elevation (`hover-lift` on hover without nested cards-within-cards or thick left accent stripes); subtle hairline dividers and bottom green/gold accent rules mirroring the reference stat cards.
  - Responsive CSS Grid & Flexbox layouts (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4` for stats, 2-column stretch layout for analytics, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for quick-help services) scaling smoothly across mobile, tablet, and `1440px` desktop.

### Interactive Feedback & Motion
- **Parallax Scrolling**: Hero backdrop shifts subtly (`translate3d`) via a throttled scroll listener, creating depth without layout thrashing.
- **Kinetic Typography**: Hero display headline animates in with a staggered word/line reveal on mount.
- **Scroll-Triggered Reveals**: Stat cards, data visualization panels, and service cards fade and slide upward smoothly via `IntersectionObserver` as they enter the viewport.
- **Morphing & SVG Animations**: Custom animated Saathi emblem in the brand mark and an interactive SVG doughnut chart whose colored category arcs draw smoothly (`stroke-dashoffset` transition) when scrolled into view.
- **Micro-Interactions & Hover Effects**: Card lift (`translateY(-6px)`), mega-menu slide-in, subtle button press scale, heart/bookmark pulse on save, and instant feedback badges on phrase copy or speech playback.
- **Skeleton Screens & Page/View Transitions**: Animated shimmer skeleton cards render during `/search` requests; switching between Search Results, Directory Browse, and Saved Guides uses smooth opacity/transform view transitions.
- **Reduced Motion Compliance**: All parallax, kinetic text, and continuous animations honor `@media (prefers-reduced-motion: reduce)` by settling immediately with zero disorienting motion.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Replace Static Civic Placeholders with Real Saathi Data**
  - *Chosen Approach*: Drive the 4 Stat Cards, the Category Doughnut Chart (`10 Home`, `10 Outside`, `10 Bank & Hospital`, `10 Study & Work`), the Language & Review Readiness bars, and the 6 Quick-Help cards directly from the live `entries` dataset served by the Node.js backend.
  - *Why*: Eliminates misleading Indonesian placeholder numbers (`12.482 Penduduk`, `UMKM`) and ensures every chart segment and service card acts as a real interactive filter into Saathi's 40 guides.
  - *Alternatives Considered*: Keeping static decorative metrics—rejected because ungrounded metrics violate clarity and leave cards as dead clicks.

- **Decision 2: Replace External Stock Photo & Telemetry Ticker**
  - *Chosen Approach*: Generate a bespoke, warm, daylight-lit accessible community backdrop image locally during implementation (never relying on external `images.unsplash.com` links), and replace the reference's fixed `"LIVE MONITOR 1,248"` pill and Jakarta map iframe with a real **Emergency 112 SOS** quick-action and an Indian disability helpline/contact footer.
  - *Why*: Local generated assets never break in sandboxed environments, and replacing fake telemetry with real `112` emergency access directly serves users with disabilities.
  - *Alternatives Considered*: Retaining the Unsplash URL and live visitor pill—rejected for reliability and accessibility reasons.

- **Decision 3: Bilingual Interface Dictionary (`EN` / `HI`) + Trilingual Answer Rendering (`EN` / `HI` / `MR`)**
  - *Chosen Approach*: Maintain a structured client-side UI translation dictionary for English and Hindi so toggling `EN | हिं` updates every navigation link, hero heading, stat label, chart legend, button, and footer item instantly, while preserving the independent answer-language selector (`English`, `हिन्दी`, `मराठी`) for guide results.
  - *Why*: Users or caregivers may prefer navigating the portal in English while displaying a Marathi or Hindi `"Show Others"` communication card to a helper nearby.
  - *Alternatives Considered*: Locking UI language and answer language together—rejected because caregiver/helper scenarios often require mixing them.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram
```
┌──────────────────────────────────────────────────────────────────────┐
│                         Browser (React + Vite)                       │
│                                                                      │
│  ┌──────────────────────┐   ┌─────────────────────────────────────┐  │
│  │  Global Contexts     │   │  Portal Layout & Interactive Views  │  │
│  │  - UI Lang (EN / HI) │──▶│  - Sticky Glass Header + Mega-Menu  │  │
│  │  - Theme (Light/Dark)│   │  - Parallax Hero + Search Console   │  │
│  │  - Saved Guides      │   │  - 4 Stat Cards + Results Shimmer   │  │
│  │    (localStorage)    │   │  - SVG Doughnut + Readiness Bars    │  │
│  └──────────────────────┘   │  - 6 Quick-Help Cards + 112 Footer  │  │
│                             └──────────────────┬──────────────────┘  │
└────────────────────────────────────────────────┼─────────────────────┘
                                                 │ HTTP JSON (Same-Origin)
┌────────────────────────────────────────────────▼─────────────────────┐
│                     Node.js Express Server (:3000)                   │
│                                                                      │
│  ┌───────────────────────────┐   ┌────────────────────────────────┐  │
│  │  GET /api/overview        │   │  POST /search                  │  │
│  │  - Category counts (40)   │   │  - Param 2 Embedding API (if   │  │
│  │  - Language coverage (3)  │   │    configured) or multilingual │  │
│  │  - Browse entries by cat  │   │    TF-IDF + trigram fallback   │  │
│  └─────────────┬─────────────┘   └───────────────┬────────────────┘  │
│                └────────────────┬────────────────┘                   │
│                                 ▼                                    │
│                     In-Memory Entries Store                          │
│                  (40 entries × EN / HI / MR)                         │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State
- **Guide Entry (`entries` store)**: `{ id, category ("home" | "outside" | "bank" | "study"), source, checked, text: { en, hi, mr } }`, where each language object contains `{ title, problem, steps, aids, say }`.
- **Client State**:
  - `uiLang` (`"en" | "hi"`): Persisted in `localStorage`; controls all UI chrome and bilingual labels.
  - `theme` (`"light" | "dark"`): Persisted in `localStorage`; toggles `.dark` on `document.documentElement`.
  - `savedIds` (`string[]`): Persisted in `localStorage`; powers the Saved Guides drawer and bookmark pulse animation.
  - `searchState`: `{ query, category, answerLang, loading, results, error, activeView ("search" | "browse" | "saved") }`.

### Interactive Component & State Mapping
- **Header & Mega-Menu**: Clicking a category inside *Explore Categories* updates `category`, switches `activeView` to `"browse"`, and smoothly scrolls to the Guide Workspace; toggling `EN | हिं` or Light/Dark updates global state immediately.
- **Hero Search Form**: Validates `query.trim().length >= 2`, sets `loading = true` (rendering 3 shimmer skeleton cards), posts to `/search`, and transitions smoothly into result cards with Copy, Read Aloud (`window.speechSynthesis`), and Save actions.
- **Stat Cards, SVG Doughnut Segments & 6 Quick-Help Cards**: Each item binds `onClick` to filter `category` (or highlight emergency/language options), fetches or filters matching guides from `/api/overview`, and scrolls to the Guide Workspace so zero cards are decorative dead ends.
- **Emergency 112 Action**: Opens a compact, high-contrast drawer with one-tap `tel:112` calling and bilingual/Marathi emergency display phrases.

### Styling & Asset Strategy
- Add Tailwind CSS v4 (`@tailwindcss/vite` or PostCSS setup) alongside custom CSS rules for glassmorphism, fluid `clamp()` typography, shimmer keyframes, SVG stroke animations, and `prefers-reduced-motion` overrides—replacing the CDN Tailwind script from the HTML prototype with a proper bundled Vite CSS build.
- Generate a bespoke `16:9` hero backdrop asset using `generate_image` during implementation (with a CSS gradient fallback container) so no fragile external image URLs exist.
