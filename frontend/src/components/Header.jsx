import { useState } from "react";
import { Bookmark, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { BrandEmblem } from "./BrandEmblem.jsx";

export function Header({
  t,
  uiLang,
  onToggleUiLang,
  theme,
  onToggleTheme,
  savedCount,
  onNavigateSection,
  onSelectMegaItem,
  onOpenSaved,
  onOpenEmergency
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  function handleMegaSelect(item) {
    setMegaOpen(false);
    setMobileOpen(false);
    onSelectMegaItem(item);
  }

  return (
    <header className="sticky top-0 z-50 h-16 glass-header border-b border-slate-200/70 dark:border-white/10">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection("top");
          }}
          className="brand-link flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-[#2d5016] dark:text-white"
        >
          <BrandEmblem />
          <span>{t.brand}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("top");
            }}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-700 hover:text-[#2d5016] dark:text-slate-200 dark:hover:text-[#d4af37] transition-colors"
          >
            {t.nav.home}
          </a>

          <div
            className="group relative py-4"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
              className="flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium text-slate-700 hover:text-[#2d5016] dark:text-slate-200 dark:hover:text-[#d4af37] transition-colors"
            >
              <span>{t.nav.categories}</span>
              <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>

            <div
              className={`mega-menu ${megaOpen ? "mega-menu-open" : ""} absolute left-1/2 top-full w-[720px] -translate-x-1/2 rounded-b-2xl border border-t-4 border-slate-200/80 border-t-[#d4af37] bg-white p-7 shadow-2xl dark:border-white/10 dark:border-t-[#d4af37] dark:bg-[#142010] grid grid-cols-4 gap-6`}
            >
              {[
                { title: t.megaMenu.homeTitle, items: t.megaMenu.homeItems },
                { title: t.megaMenu.outsideTitle, items: t.megaMenu.outsideItems },
                { title: t.megaMenu.bankTitle, items: t.megaMenu.bankItems },
                { title: t.megaMenu.studyTitle, items: t.megaMenu.studyItems }
              ].map((col) => (
                <div key={col.title}>
                  <h4 className="mb-3 text-xs font-bold tracking-wider text-[#2d5016] dark:text-[#d4af37]">
                    {col.title}
                  </h4>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleMegaSelect(item)}
                          className="text-left text-sm text-slate-600 hover:text-[#2d5016] dark:text-slate-300 dark:hover:text-[#d4af37] transition-colors"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <a
            href="#insights"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("insights");
            }}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-700 hover:text-[#2d5016] dark:text-slate-200 dark:hover:text-[#d4af37] transition-colors"
          >
            {t.nav.insights}
          </a>

          <button
            type="button"
            onClick={onOpenEmergency}
            className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-700 hover:text-[#b00020] dark:text-slate-200 dark:hover:text-rose-400 transition-colors"
          >
            {t.nav.emergency}
          </button>
        </nav>

        {/* Zone 3: Interactive utility controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleUiLang}
            className="press-bounce inline-flex h-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 px-3.5 text-xs font-semibold text-slate-800 hover:border-[#2d5016] dark:border-white/15 dark:bg-white/10 dark:text-slate-100 whitespace-nowrap shrink-0"
            aria-label="Switch interface language between English and Hindi"
          >
            {uiLang === "en" ? "EN · हिं" : "हिं · EN"}
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="press-bounce hidden sm:inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-300/80 bg-white/80 px-3.5 text-xs font-semibold text-slate-800 hover:border-[#d4af37] dark:border-white/15 dark:bg-white/10 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#2d5016] dark:text-[#d4af37]" />
            <span>{t.actions.saved}</span>
            <span className="tabular-nums text-slate-500 dark:text-slate-300">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? t.actions.toggleThemeLight : t.actions.toggleThemeDark}
            className="press-bounce inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-amber-300 dark:hover:bg-white/20 shrink-0"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.actions.closeMenu : t.actions.openMenu}
            className="press-bounce inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 text-slate-700 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 lg:hidden shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Adaptive mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden animate-view-enter border-b border-slate-200 bg-white/95 px-4 py-4 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#111b0d]/95">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateSection("top");
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateSection("workspace");
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {t.nav.categories}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateSection("insights");
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {t.nav.insights}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSaved();
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {t.actions.saved} ({savedCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEmergency();
              }}
              className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-[#b00020] hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
            >
              {t.nav.emergency}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
