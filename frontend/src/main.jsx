import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import { UI_COPY } from "./i18n.js";
import { Header } from "./components/Header.jsx";
import { HeroSection } from "./components/HeroSection.jsx";
import { StatStrip } from "./components/StatStrip.jsx";
import { GuideWorkspace } from "./components/GuideWorkspace.jsx";
import { AnalyticsSection } from "./components/AnalyticsSection.jsx";
import { ServicesGrid } from "./components/ServicesGrid.jsx";
import { EmergencyDrawer } from "./components/EmergencyDrawer.jsx";
import { Footer } from "./components/Footer.jsx";

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("saathi-theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getInitialUiLang() {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("saathi-ui-lang");
  return saved === "hi" ? "hi" : "en";
}

function getInitialAnswerLang() {
  if (typeof window === "undefined") return "en";
  return window.localStorage.getItem("saathi-answer-lang") || "en";
}

function getInitialSavedIds() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem("saathi-saved-ids");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [uiLang, setUiLang] = useState(getInitialUiLang);
  const [theme, setTheme] = useState(getInitialTheme);
  const [savedIds, setSavedIds] = useState(getInitialSavedIds);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [answerLang, setAnswerLang] = useState(getInitialAnswerLang);

  const [activeView, setActiveView] = useState("browse");
  const [browseCategory, setBrowseCategory] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [lastSearchedQuery, setLastSearchedQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [overview, setOverview] = useState(null);
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  const t = UI_COPY[uiLang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem("saathi-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("saathi-ui-lang", uiLang);
  }, [uiLang]);

  useEffect(() => {
    window.localStorage.setItem("saathi-answer-lang", answerLang);
  }, [answerLang]);

  useEffect(() => {
    window.localStorage.setItem("saathi-saved-ids", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    let active = true;
    fetch("/api/overview")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) setOverview(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function runSearch(nextQuery = query, nextCat = category, nextLang = answerLang) {
    if (nextQuery.trim().length < 2) return;
    setLoading(true);
    setError(false);
    setActiveView("search");
    setLastSearchedQuery(nextQuery.trim());
    scrollToSection("workspace");

    try {
      const r = await fetch("/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: nextQuery, category: nextCat, lang: nextLang })
      });
      if (!r.ok) throw new Error("Search failed");
      const data = await r.json();
      setSearchResults(data);
    } catch {
      setError(true);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  }

  function handleAnswerLangChange(nextLang) {
    setAnswerLang(nextLang);
    if (activeView === "search" && lastSearchedQuery.length >= 2) {
      runSearch(lastSearchedQuery, category, nextLang);
    }
  }

  function handleQuickPrompt(item) {
    setQuery(item.q);
    setCategory(item.cat || "");
    runSearch(item.q, item.cat || "", answerLang);
  }

  function handleSelectCategory(cat) {
    setBrowseCategory(cat);
    setActiveView("browse");
    scrollToSection("workspace");
  }

  function handleSelectService(item) {
    if (item.query) {
      setQuery(item.query);
      setCategory(item.cat || "");
      runSearch(item.query, item.cat || "", answerLang);
    } else {
      handleSelectCategory(item.cat || "");
    }
  }

  function handleToggleSave(id) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-slate-800 transition-colors duration-200 dark:bg-[#0c140a] dark:text-slate-100">
      <Header
        t={t}
        uiLang={uiLang}
        onToggleUiLang={() => setUiLang((prev) => (prev === "en" ? "hi" : "en"))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        savedCount={savedIds.length}
        onNavigateSection={scrollToSection}
        onSelectMegaItem={(item) => {
          setQuery(item.query);
          setCategory(item.cat);
          runSearch(item.query, item.cat, answerLang);
        }}
        onOpenSaved={() => {
          setActiveView("saved");
          scrollToSection("workspace");
        }}
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      <main>
        <HeroSection
          t={t}
          uiLang={uiLang}
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          answerLang={answerLang}
          onAnswerLangChange={handleAnswerLangChange}
          loading={loading}
          onSearchSubmit={() => runSearch()}
          onQuickPrompt={handleQuickPrompt}
        />

        <StatStrip
          t={t}
          overview={overview}
          onBrowseAll={() => {
            setBrowseCategory("");
            setActiveView("browse");
            scrollToSection("workspace");
          }}
          onCycleAnswerLang={() => scrollToSection("insights")}
          onFilterAreas={() => {
            setActiveView("browse");
            scrollToSection("workspace");
          }}
          onOpenEmergency={() => setEmergencyOpen(true)}
        />

        <GuideWorkspace
          t={t}
          activeView={activeView}
          onChangeView={setActiveView}
          loading={loading}
          error={error}
          searchResults={searchResults}
          overviewEntries={overview?.entries || []}
          browseCategory={browseCategory}
          onChangeBrowseCategory={setBrowseCategory}
          answerLang={answerLang}
          onAnswerLangChange={handleAnswerLangChange}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          lastSearchedQuery={lastSearchedQuery}
        />

        <AnalyticsSection
          t={t}
          overview={overview}
          answerLang={answerLang}
          onSelectLanguage={(code) => {
            handleAnswerLangChange(code);
            scrollToSection("workspace");
          }}
          onSelectCategory={handleSelectCategory}
        />

        <ServicesGrid t={t} onSelectService={handleSelectService} />
      </main>

      <Footer
        t={t}
        onSelectCategory={handleSelectCategory}
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      <EmergencyDrawer
        t={t}
        open={emergencyOpen}
        onOpen={() => setEmergencyOpen(true)}
        onClose={() => setEmergencyOpen(false)}
      />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
