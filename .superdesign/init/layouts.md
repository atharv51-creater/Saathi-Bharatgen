## layouts.md — Shared layout components

### Header (App Shell)
- Source: `frontend/src/components/Header.jsx`
- Description: Sticky top bar containing brand wordmark, primary navigation (Home, Categories mega menu, Insights, Help & 112), language toggle, saved guide counter, theme toggle, mobile menu button, and adaptive mobile drawer.
- Full source: included in `components.md` under "Header"

### Footer
- Source: `frontend/src/components/Footer.jsx`
- Description: Bottom site footer (dark bg) with four columns: brand + tagline, life-area quick links (Home, Outside, Bank & Hospital, Study & Work), helplines + emergency call button, about text; copyright line at bottom.
- Full source: included in `components.md` under "Footer"

### EmergencyDrawer
- Source: `frontend/src/components/EmergencyDrawer.jsx`
- Description: Fixed floating SOS trigger button (bottom-right) and modal dialog overlay with emergency phone numbers (112, Kiran 1800-599-0019) and multilingual phrase cards (copy + speak aloud).
- Full source: included in `components.md` under "EmergencyDrawer"

### StatStrip
- Source: `frontend/src/components/StatStrip.jsx`
- Description: Horizontal strip of 4 stat cards (Guides count, Languages count, Areas count, SOS number) with icons, scroll-reveal animation, and hover lift; each card links to a portal action.
- Full source: included in `components.md` under "StatStrip"

### ServicesGrid
- Source: `frontend/src/components/ServicesGrid.jsx`
- Description: Grid of 6 service category cards with icons, titles, descriptions, hover lift, and scroll-reveal; each card triggers a search or category filter via `onSelectService`.
- Full source: included in `components.md` under "ServicesGrid"

### BrandEmblem
- Source: `frontend/src/components/BrandEmblem.jsx`
- Description: Brand logo mark — green rounded square containing a morphing ring SVG with gold center dot. Used in Header and Footer.
- Full source: included in `components.md` under "BrandEmblem"

### GuideWorkspace (main page shell)
- Source: `frontend/src/components/GuideWorkspace.jsx`
- Description: The main content area / page shell that renders search/browse/saved views of assistive guides, category filter bar, language selector, view tabs, and individual guide cards with copy/speak/save actions.
- Full source: included in `components.md` under "GuideWorkspace"

### HeroSection
- Source: `frontend/src/components/HeroSection.jsx`
- Description: Landing hero section with kinetic word-reveal typography, search console (textarea, category select, language select, submit button), and quick-example prompt chips.
- Full source: included in `components.md` under "HeroSection"

### AnalyticsSection
- Source: `frontend/src/components/AnalyticsSection.jsx`
- Description: Insights page section with animated SVG doughnut chart, language/readiness readiness bars, and an interactive 23-language matrix selector.
- Full source: included in `components.md` under "GuideWorkspace" area (note: AnalyticsSection source not separately listed but available at path above)
