## extractable-components.md — Components extractable as Superdesign DraftComponents

### Layout Components

#### Header
- Source: `frontend/src/components/Header.jsx`
- Category: layout
- Description: Sticky top navigation bar with brand, mega menu, utility controls, mobile drawer
- Extractable props: `activeItem` (string, default: "home"), `showNotification` (boolean, default: false), `savedCount` (number, default: 0)
- Hardcoded: Logo SVG (BrandEmblem), menu items text, icon names, all CSS classes, mega menu column structure

#### Footer
- Source: `frontend/src/components/Footer.jsx`
- Category: layout
- Description: Bottom site footer with brand, quick links, helplines, about text
- Extractable props: none (content driven by `t` i18n object)
- Hardcoded: Logo SVG, link text, helpline numbers, copyright text, column layout

#### EmergencyDrawer
- Source: `frontend/src/components/EmergencyDrawer.jsx`
- Category: layout
- Description: Floating SOS trigger + modal with emergency numbers and multilingual phrase cards
- Extractable props: `open` (boolean), `onOpen` (fn), `onClose` (fn)
- Hardcoded: Phone numbers (112, 1800-599-0019), phrase cards data (from `t.emergency.phrases`), icon names, all CSS

#### StatStrip
- Source: `frontend/src/components/StatStrip.jsx`
- Category: layout
- Description: Horizontal stat card strip (guides, languages, areas, SOS)
- Extractable props: `cards` (array of card configs with value/label/icon/onClick), `visible` (boolean for scroll-reveal)
- Hardcoded: Icon components, stat card colors, border classes, grid layout, transition delays

#### ServicesGrid
- Source: `frontend/src/components/ServicesGrid.jsx`
- Category: layout
- Description: Grid of 6 service category cards
- Extractable props: `items` (array of service items with id/title/desc/cat/query), `visible` (boolean for scroll-reveal)
- Hardcoded: Icon components, icon wrap color classes, SERVICE_META color mapping, grid columns

### Basic Components

#### BrandEmblem
- Source: `frontend/src/components/BrandEmblem.jsx`
- Category: basic
- Description: Brand logo mark (green ring with gold center dot)
- Extractable props: none
- Hardcoded: SVG path, colors (#2d5016, #d4af37), size classes, ring animation class

#### GuideWorkspace card (individual guide card)
- Source: `frontend/src/components/GuideWorkspace.jsx` (rendered inside `.map()`)
- Category: basic
- Description: Single assistive guide card with title, problem, steps, aids, ready sentence, copy/speak/save actions
- Extractable props: `item` (guide data: id, title, problem, steps, aids, say, source, checked, score, category, returnedLang), `isSaved` (boolean), `isCopied` (boolean), `isSpeaking` (boolean), `itemLang` (string), `speechCode` (string), `catLabel` (string), `savedIds` (array), `onToggleSave` (fn), `handleCopy` (fn), `handleSpeak` (fn)
- Hardcoded: Button labels, icon names, CSS classes, amber say-box styling, copy/speak animation classes

#### SkeletonCard
- Source: `frontend/src/components/GuideWorkspace.jsx`
- Category: basic
- Description: Loading skeleton card for search results
- Extractable props: none
- Hardcoded: All CSS classes, shimmer animation, colors
