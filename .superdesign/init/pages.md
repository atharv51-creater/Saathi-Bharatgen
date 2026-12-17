## pages.md — Page component dependency trees

### /top (Home / Hero Page)
Entry: `frontend/src/main.jsx` → `HeroSection` (`frontend/src/components/HeroSection.jsx`)
Dependencies:
- `frontend/src/components/HeroSection.jsx`
  - `frontend/src/hooks/useMotion.js` (useParallax)
  - `frontend/src/languages.js` (SUPPORTED_LANGUAGES)
  - `frontend/src/assets/images/saathi_hero_community_1797487021145.jpg`
  - `lucide-react` (ArrowRight, Search)
- `frontend/src/style.css` (fluid typography, glass surfaces, kinetic word animation)

### /workspace (Assistive Guidance Workspace)
Entry: `frontend/src/main.jsx` → `GuideWorkspace` (`frontend/src/components/GuideWorkspace.jsx`)
Dependencies:
- `frontend/src/components/GuideWorkspace.jsx`
  - `frontend/src/languages.js` (SUPPORTED_LANGUAGES, getLanguageMeta)
  - `lucide-react` (Bookmark, Check, Copy, SearchX, Volume2, VolumeX)
- `frontend/src/style.css` (skeleton shimmer, view transition, hover-lift, press-bounce, save pulse)
- `frontend/src/main.jsx` state: `activeView`, `searchResults`, `overviewEntries`, `browseCategory`, `answerLang`, `savedIds`, `lastSearchedQuery`, `loading`, `error`

### /insights (Analytics / Readiness Dashboard)
Entry: `frontend/src/main.jsx` → `AnalyticsSection` (`frontend/src/components/AnalyticsSection.jsx`)
Dependencies:
- `frontend/src/components/AnalyticsSection.jsx`
  - `frontend/src/hooks/useMotion.js` (useScrollReveal)
  - `frontend/src/languages.js` (SUPPORTED_LANGUAGES)
  - `lucide-react` (Activity, CheckCircle2, Clock, PieChart)
- `frontend/src/style.css` (scroll-reveal)

### Shared layout components (rendered on every page)

#### Header (`frontend/src/components/Header.jsx`)
Dependencies:
- `frontend/src/components/BrandEmblem.jsx`
- `lucide-react` (Bookmark, ChevronDown, Menu, Moon, Sun, X)

#### Footer (`frontend/src/components/Footer.jsx`)
Dependencies:
- `frontend/src/components/BrandEmblem.jsx`
- `lucide-react` (PhoneCall)

#### StatStrip (`frontend/src/components/StatStrip.jsx`)
Dependencies:
- `frontend/src/hooks/useMotion.js` (useScrollReveal)
- `lucide-react` (BookOpen, Compass, Globe2, PhoneCall)

#### ServicesGrid (`frontend/src/components/ServicesGrid.jsx`)
Dependencies:
- `frontend/src/hooks/useMotion.js` (useScrollReveal)
- `lucide-react` (BookOpen, Briefcase, Bus, HeartPulse, Home, Landmark)

#### EmergencyDrawer (`frontend/src/components/EmergencyDrawer.jsx`)
Dependencies:
- `lucide-react` (Check, Copy, PhoneCall, Volume2, X)

#### BrandEmblem (`frontend/src/components/BrandEmblem.jsx`)
Dependencies: none (self-contained SVG)

### i18n / data
- `frontend/src/i18n.js` — UI_COPY object (EN + HI translations for all UI strings)
- `frontend/src/languages.js` — SUPPORTED_LANGUAGES array (23 languages), getLanguageMeta helper
- `frontend/src/hooks/useMotion.js` — usePrefersReducedMotion, useScrollReveal, useParallax
