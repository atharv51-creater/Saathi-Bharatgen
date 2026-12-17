## routes.md — Page / route mapping

### Routing approach
This is a **single-page Vite + React application** (no React Router, Next.js, or Nuxt). Navigation is handled via hash-based section anchors (`scrollToSection`) and view-state toggles inside `App` (`frontend/src/main.jsx`). The server (`server.js`) serves a static SPA fallback in production.

### Top-level sections / routes

| Anchor | Component | Description | Layout used |
|--------|-----------|-------------|-------------|
| `#top` | `HeroSection` (`frontend/src/components/HeroSection.jsx`) | Landing hero with kinetic headline, search console, category + language selectors, quick-example chips | Full-page hero, glass-card search console |
| `#workspace` | `GuideWorkspace` (`frontend/src/components/GuideWorkspace.jsx`) | Main assistive-guidance workspace with 3 views: Search & Reasoning, Browse Guides, Saved Guides | Category filter bar, language dropdown, view tabs, guide card grid |
| `#insights` | `AnalyticsSection` (`frontend/src/components/AnalyticsSection.jsx`) | Coverage & 23-language readiness dashboard with doughnut chart, readiness bars, language matrix | Doughnut chart, progress bars, language grid |

### Workspace sub-views (controlled by `activeView` state in `main.jsx`)

| View | Trigger | Description |
|------|---------|-------------|
| `search` | Search submit / quick prompt / lang change | Semantic search results with match score %, helpful aids, ready-to-show phrase |
| `browse` | Category filter / "Browse All" | Filtered guide cards by category (home, outside, bank, study) |
| `saved` | Saved bookmark button | User-saved guide cards |

### Categories (used for filtering)

| Category ID | Label (EN) | Description |
|-------------|------------|-------------|
| `home` | Home | Home & self-care tasks |
| `outside` | Outside | Outside & transit |
| `bank` | Bank & Hospital | Bank & hospital access |
| `study` | Study & Work | Study, exams, workplace |

### Router config
No router config file exists. Navigation is wired in `frontend/src/main.jsx` via `onNavigateSection` (scrollToSection) and `onSelectCategory` (setBrowseCategory + setActiveView("browse")).

### Key page summaries
- **Home/Landing (`#top`)**: Hero headline, search bar to describe daily challenges, 23-language answer-language selector, 4 quick-example prompt chips.
- **Workspace (`#workspace`)**: Card grid of assistive guides; each card shows practical steps, helpful aids (conditional), ready-to-show sentence, copy phrase, read aloud, save bookmark; fallback notice when language has no translation.
- **Insights (`#insights`)**: Dataset coverage stats, animated doughnut chart by life area, language & reasoning readiness bars, 23-language interactive matrix to switch answer language.
