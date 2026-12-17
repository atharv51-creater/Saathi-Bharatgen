## components.md — Shared UI primitives

### BrandEmblem
- Source: `frontend/src/components/BrandEmblem.jsx`
- Description: Brand logo mark — a morphing ring with a gold center dot
- Key props: none
- Full source:

```jsx
export function BrandEmblem() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2d5016] text-white shadow-sm dark:bg-[#3f6f20]">
      <svg
        viewBox="0 0 32 32"
        className="emblem-ring h-5 w-5"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 4C11.58 4 8 7.58 8 12C8 17.5 16 26 16 26C16 26 24 17.5 24 12C24 7.58 20.42 4 16 4Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="12" r="3" fill="#d4af37" />
      </svg>
    </span>
  );
}
```

### EmergencyDrawer
- Source: `frontend/src/components/EmergencyDrawer.jsx`
- Description: Floating SOS trigger + modal dialog with emergency helplines and multilingual phrase cards
- Key props: `t` (i18n copy object), `open` (boolean), `onOpen` (fn), `onClose` (fn)
- Full source:

```jsx
import { useState } from "react";
import { Check, Copy, PhoneCall, Volume2, X } from "lucide-react";

export function EmergencyDrawer({ t, open, onOpen, onClose }) {
  const [copiedLang, setCopiedLang] = useState(null);

  function copyPhrase(lang, text) {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLang(lang);
      window.setTimeout(() => setCopiedLang(null), 1600);
    });
  }

  function speakPhrase(lang, text) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";
    window.speechSynthesis.speak(u);
  }

  return (
    <>
      <button
        type="button"
        onClick={onOpen}
        className="press-bounce fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-[#b00020] px-4 text-xs font-bold text-white shadow-xl hover:bg-[#8e001a] whitespace-nowrap"
      >
        <PhoneCall className="h-4 w-4" aria-hidden="true" />
        <span>{t.emergency.floatingLabel}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-dialog-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-view-enter w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#152112]"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 id="emergency-dialog-title" className="text-xl font-bold text-[#b00020] dark:text-rose-400">
                  {t.emergency.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {t.emergency.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.actions.closeMenu}
                className="press-bounce inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-5 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:112"
                className="press-bounce inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#b00020] px-5 text-sm font-bold text-white hover:bg-[#8e001a]"
              >
                <PhoneCall className="h-4 w-4" />
                <span>{t.emergency.callNow}</span>
              </a>
              <a
                href="tel:18005990019"
                className="press-bounce inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
              >
                {t.emergency.helplineNumber}
              </a>
            </div>

            <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.emergency.helplineLabel} {t.emergency.helplineNumber}
            </p>

            <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-white/10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t.emergency.phrasesTitle}
              </h3>
              {t.emergency.phrases.map((item) => (
                <div
                  key={item.lang}
                  className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-700/40 dark:bg-amber-950/25"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-900 dark:text-amber-300">
                      {item.label}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyPhrase(item.lang, item.text)}
                        className="inline-flex h-8 items-center gap-1 rounded-md border border-amber-300/70 bg-white px-2 text-xs font-semibold text-slate-700 dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
                      >
                        {copiedLang === item.lang ? (
                          <Check className="h-3 w-3 text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>
                          {copiedLang === item.lang ? t.workspace.copied : t.workspace.copyPhrase}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakPhrase(item.lang, item.text)}
                        aria-label={`${t.workspace.readAloud} (${item.label})`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-amber-300/70 bg-white text-slate-700 dark:border-white/15 dark:bg-white/10 dark:text-slate-100"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-amber-50">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
```

### Footer
- Source: `frontend/src/components/Footer.jsx`
- Description: Bottom site footer with brand, life-area quick links, helplines, and about text
- Key props: `t` (i18n copy object), `onSelectCategory` (fn), `onOpenEmergency` (fn)
- Full source:

```jsx
import { PhoneCall } from "lucide-react";
import { BrandEmblem } from "./BrandEmblem.jsx";

export function Footer({ t, onSelectCategory, onOpenEmergency }) {
  return (
    <footer className="bg-[#0a1a05] pb-14 pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <BrandEmblem />
              <span className="text-lg font-bold tracking-tight text-white">
                {t.brand}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300/85">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#d4af37]">
              {t.footer.quickLinksTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {["home", "outside", "bank", "study"].map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#d4af37] transition-colors"
                  >
                    {t.categories[cat]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#d4af37]">
              {t.footer.helplinesTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {t.footer.helplines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onOpenEmergency}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#b00020] px-4 py-2 text-xs font-bold text-white hover:bg-[#8e001a]"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>{t.emergency.floatingLabel}</span>
            </button>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#d4af37]">
              {t.footer.notesTitle}
            </h4>
            <p className="text-sm leading-relaxed text-slate-300/85">
              {t.footer.notesBody}
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
```

### GuideWorkspace
- Source: `frontend/src/components/GuideWorkspace.jsx`
- Description: Main assistive-guidance card grid — search/browse/saved views with practical steps, helpful aids, and ready-to-show phrases
- Key props: `t`, `activeView`, `onChangeView`, `loading`, `error`, `searchResults`, `overviewEntries`, `browseCategory`, `onChangeBrowseCategory`, `answerLang`, `onAnswerLangChange`, `savedIds`, `onToggleSave`, `lastSearchedQuery`
- Full source:

```jsx
import { useEffect, useState } from "react";
import { Bookmark, Check, Copy, SearchX, Volume2, VolumeX } from "lucide-react";
import { SUPPORTED_LANGUAGES, getLanguageMeta } from "../languages.js";

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#152112]">
      <div className="skeleton-shimmer mb-4 h-4 w-32 rounded bg-slate-200 dark:bg-white/10" />
      <div className="skeleton-shimmer mb-3 h-6 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
      <div className="skeleton-shimmer mb-2 h-4 w-full rounded bg-slate-100 dark:bg-white/5" />
      <div className="skeleton-shimmer mb-5 h-4 w-5/6 rounded bg-slate-100 dark:bg-white/5" />
      <div className="skeleton-shimmer h-20 w-full rounded-xl bg-amber-100/60 dark:bg-amber-950/30" />
    </div>
  );
}

export function GuideWorkspace({
  t,
  activeView,
  onChangeView,
  loading,
  error,
  searchResults,
  overviewEntries,
  browseCategory,
  onChangeBrowseCategory,
  answerLang,
  onAnswerLangChange,
  savedIds,
  onToggleSave,
  lastSearchedQuery
}) {
  const [copiedId, setCopiedId] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);
  const [pulsingId, setPulsingId] = useState(null);

  const langMeta = getLanguageMeta(answerLang);
  const isFallbackToEn = !["en", "hi", "mr"].includes(answerLang);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function handleCopy(id, text) {
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    });
  }

  function handleSpeak(id, text, speechCode) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !text) {
      return;
    }
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = speechCode;
    utter.onend = () => setSpeakingId(null);
    utter.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utter);
  }

  function handleSaveClick(id) {
    onToggleSave(id);
    setPulsingId(id);
    window.setTimeout(() => {
      setPulsingId((prev) => (prev === id ? null : prev));
    }, 340);
  }

  const browseItems = overviewEntries
    .filter((e) => !browseCategory || e.category === browseCategory)
    .map((e) => ({
      id: e.id,
      category: e.category,
      source: e.source,
      checked: e.checked,
      returnedLang: e.text[answerLang] ? answerLang : "en",
      ...(e.text[answerLang] || e.text.en)
    }));

  const savedItems = overviewEntries
    .filter((e) => savedIds.includes(e.id))
    .map((e) => ({
      id: e.id,
      category: e.category,
      source: e.source,
      checked: e.checked,
      returnedLang: e.text[answerLang] ? answerLang : "en",
      ...(e.text[answerLang] || e.text.en)
    }));

  const itemsToRender =
    activeView === "search"
      ? searchResults || []
      : activeView === "browse"
        ? browseItems
        : savedItems;

  return (
    <section id="workspace" className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-10">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="fluid-section-title font-bold text-[#2d5016] dark:text-white">
            {t.workspace.title}
          </h2>
          {activeView === "search" && lastSearchedQuery && !loading && searchResults && (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300" role="status">
              {searchResults.length > 0
                ? t.workspace.resultsFound(searchResults.length)
                : t.workspace.noMatch}
            </p>
          )}
          {isFallbackToEn && itemsToRender.length > 0 && (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t.workspace.fallbackLangNotice(langMeta.name)}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="workspace-lang-select"
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap"
            >
              {t.workspace.langControlLabel}:
            </label>
            <select
              id="workspace-lang-select"
              value={answerLang}
              onChange={(e) => onAnswerLangChange(e.target.value)}
              className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 shadow-xs dark:border-white/10 dark:bg-[#152112] dark:text-slate-100"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName === l.name ? l.name : `${l.nativeName} — ${l.name}`}
                </option>
              ))}
            </select>
          </div>
          <div
            role="tablist"
            aria-label="Guide view modes"
            className="inline-flex w-fit rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-white/10 dark:bg-[#152112]"
          >
            {[
              { id: "search", label: t.workspace.tabs.search },
              { id: "browse", label: `${t.workspace.tabs.browse} (${overviewEntries.length})` },
              { id: "saved", label: `${t.workspace.tabs.saved} (${savedIds.length})` }
            ].map((tab) => {
              const active = activeView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeView(tab.id)}
                  className={`press-bounce rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[#2d5016] text-white dark:bg-[#d4af37] dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {activeView === "browse" && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {Object.entries(t.categories).map(([key, label]) => {
            const selected = browseCategory === key;
            return (
              <button
                key={key || "all"}
                type="button"
                onClick={() => onChangeBrowseCategory(key)}
                className={`press-bounce rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  selected
                    ? "border-[#2d5016] bg-[#2d5016] text-white dark:border-[#d4af37] dark:bg-[#d4af37] dark:text-slate-950"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#2d5016] dark:border-white/10 dark:bg-[#152112] dark:text-slate-200 dark:hover:border-[#d4af37]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
      <div key={`${activeView}-${browseCategory}-${answerLang}`} className="animate-view-enter">
        {loading && activeView === "search" ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3" aria-busy="true">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : error && activeView === "search" ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50/80 p-8 text-center dark:border-rose-900/40 dark:bg-rose-950/20">
            <p className="text-base font-medium text-[#b00020] dark:text-rose-300">
              {t.workspace.searchError}
            </p>
          </div>
        ) : activeView === "search" && searchResults === null ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-8 text-center dark:border-white/10 dark:bg-[#152112]">
            <p className="mx-auto max-w-2xl text-base text-slate-600 dark:text-slate-300">
              {t.workspace.emptySearchPrompt}
            </p>
          </div>
        ) : itemsToRender.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-10 text-center dark:border-white/10 dark:bg-[#152112]">
            <SearchX className="mx-auto mb-3 h-8 w-8 text-slate-400" />
            <p className="mx-auto max-w-xl text-base text-slate-600 dark:text-slate-300">
              {activeView === "saved" ? t.workspace.emptySaved : t.workspace.noMatch}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {itemsToRender.map((item) => {
              const isSaved = savedIds.includes(item.id);
              const isCopied = copiedId === item.id;
              const isSpeaking = speakingId === item.id;
              const itemLang = item.returnedLang || (["en", "hi", "mr"].includes(answerLang) ? answerLang : "en");
              const speechCode = itemLang === "hi" ? "hi-IN" : itemLang === "mr" ? "mr-IN" : "en-IN";
              const catLabel =
                t.categories[item.category] ||
                t.categories[
                  overviewEntries.find((e) => e.id === item.id)?.category || ""
                ] ||
                "";

              return (
                <article
                  key={item.id}
                  lang={itemLang}
                  className="hover-lift flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#152112]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span>{catLabel || t.brand}</span>
                      {typeof item.score === "number" && (
                        <span className="tabular-nums font-semibold text-[#2d5016] dark:text-[#d4af37]">
                          {t.workspace.matchScore(Math.min(100, Math.round(item.score * 100)))}
                        </span>
                      )}
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    {item.problem && (
                      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                        {item.problem}
                      </p>
                    )}
                    <div className="mb-4 space-y-3 border-t border-slate-100 pt-4 text-sm dark:border-white/10">
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-[#2d5016] dark:text-[#8fd158]">
                          {t.workspace.stepsLabel}
                        </span>
                        <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">
                          {item.steps}
                        </p>
                      </div>
                      {item.aids && (
                        <div>
                          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {t.workspace.aidsLabel}
                          </span>
                          <p className="mt-1 text-slate-700 dark:text-slate-200">
                            {item.aids}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="mb-5 rounded-xl border border-amber-200/90 bg-amber-50/80 p-4 dark:border-amber-700/40 dark:bg-amber-950/30">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-amber-900/80 dark:text-amber-300">
                        {t.workspace.sayLabel}
                      </span>
                      <blockquote className="text-lg font-semibold leading-snug text-slate-900 dark:text-amber-50">
                        “{item.say}”
                      </blockquote>
                    </div>
                  </div>
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.say)}
                        className="press-bounce inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:border-[#2d5016] hover:text-[#2d5016] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#d4af37] dark:hover:text-[#d4af37]"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{isCopied ? t.workspace.copied : t.workspace.copyPhrase}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(item.id, `${item.title}. ${item.steps}. ${item.say}`, speechCode)
                        }
                        className="press-bounce inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:border-[#2d5016] hover:text-[#2d5016] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#d4af37] dark:hover:text-[#d4af37]"
                      >
                        {isSpeaking ? (
                          <VolumeX className="h-3.5 w-3.5 text-[#b00020] dark:text-rose-400" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {isSpeaking ? t.workspace.stopReading : t.workspace.readAloud}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveClick(item.id)}
                        className={`press-bounce inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                          isSaved
                            ? "border-[#d4af37] bg-[#d4af37]/15 text-[#7d610b] dark:bg-[#d4af37]/20 dark:text-[#f0cf65]"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#d4af37] dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${
                            pulsingId === item.id ? "animate-save-pulse" : ""
                          } ${isSaved ? "fill-current" : ""}`}
                        />
                        <span>{isSaved ? t.workspace.savedGuide : t.workspace.saveGuide}</span>
                      </button>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {t.workspace.sourceNote} {item.source}.{" "}
                      {item.checked ? t.workspace.verifiedNote : t.workspace.draftNote}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
```

### Header
- Source: `frontend/src/components/Header.jsx`
- Description: Sticky top header with brand wordmark, single-line nav, mega menu dropdown, language/theme toggles, saved counter, mobile drawer
- Key props: `t`, `uiLang`, `onToggleUiLang`, `theme`, `onToggleTheme`, `savedCount`, `onNavigateSection`, `onSelectMegaItem`, `onOpenSaved`, `onOpenEmergency`
- Full source:

```jsx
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
```

### HeroSection
- Source: `frontend/src/components/HeroSection.jsx`
- Description: Hero section with kinetic typography headline, search console, category select, 23-language select, and quick-example buttons
- Key props: `t`, `uiLang`, `query`, `onQueryChange`, `category`, `onCategoryChange`, `answerLang`, `onAnswerLangChange`, `loading`, `onSearchSubmit`, `onQuickPrompt`
- Full source:

```jsx
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import heroImage from "../assets/images/saathi_hero_community_1797487021145.jpg";
import { useParallax } from "../hooks/useMotion.js";
import { SUPPORTED_LANGUAGES } from "../languages.js";

export function HeroSection({
  t,
  uiLang,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  answerLang,
  onAnswerLangChange,
  loading,
  onSearchSubmit,
  onQuickPrompt
}) {
  const parallaxOffset = useParallax(0.2);
  const [imgError, setImgError] = useState(false);
  const [validationError, setValidationError] = useState("");

  const line1Words = t.hero.headlineLine1.split(" ");
  const line2Words = t.hero.headlineAccent.split(" ");

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim().length < 2) {
      setValidationError(t.hero.validationMin);
      return;
    }
    setValidationError("");
    onSearchSubmit();
  }

  return (
    <section
      id="top"
      className="relative min-h-[82vh] flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#1b320d] via-[#132409] to-[#0a1405] pb-24 pt-12 lg:pb-28 lg:pt-16"
    >
      {!imgError && (
        <img
          src={heroImage}
          alt="Accessible sunlit Indian civic courtyard with stone ramp and community gathering"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.06)` }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
      )}
      <div className="aria-hidden=true pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <p className="mb-3 text-sm font-semibold tracking-wider text-[#d4af37] uppercase">
            {t.hero.kicker}
          </p>
          <h1 key={uiLang} className="fluid-hero-title mb-5 font-bold tracking-tight text-white">
            {line1Words.map((word, idx) => (
              <span
                key={`l1-${idx}`}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="animate-kinetic-word mr-[0.26em]"
              >
                {word}
              </span>
            ))}
            <br className="hidden sm:block" />
            <span className="text-[#d4af37]">
              {line2Words.map((word, idx) => (
                <span
                  key={`l2-${idx}`}
                  style={{ animationDelay: `${(line1Words.length + idx) * 55}ms` }}
                  className="animate-kinetic-word mr-[0.26em]"
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>
          <p className="fluid-body mb-8 max-w-2xl text-slate-100/90">
            {t.hero.subtitle}
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="glass-card max-w-4xl rounded-2xl border border-white/25 p-5 sm:p-6 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <label htmlFor="saathi-query" className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.hero.formLabel}
            </label>
            <span className="tabular-nums text-xs font-medium text-slate-500 dark:text-slate-300">
              {query.length}/300
            </span>
          </div>
          <div className="relative mb-4">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
            <textarea
              id="saathi-query"
              rows={2}
              maxLength={300}
              value={query}
              onChange={(e) => {
                onQueryChange(e.target.value);
                if (validationError && e.target.value.trim().length >= 2) {
                  setValidationError("");
                }
              }}
              placeholder={t.hero.placeholder}
              className="w-full resize-none rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2d5016] focus:outline-none dark:border-white/15 dark:bg-[#0d160a] dark:text-white dark:placeholder:text-slate-500"
            />
          </div>
          {validationError && (
            <p className="mb-3 text-sm font-medium text-[#b00020] dark:text-rose-400" role="alert">
              {validationError}
            </p>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-end">
            <div>
              <label htmlFor="saathi-category" className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.hero.categoryLabel}
              </label>
              <select
                id="saathi-category"
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 dark:border-white/15 dark:bg-[#0d160a] dark:text-slate-100"
              >
                {Object.entries(t.categories).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="saathi-answer-lang" className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t.hero.answerLangLabel}
              </label>
              <select
                id="saathi-answer-lang"
                value={answerLang}
                onChange={(e) => onAnswerLangChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 dark:border-white/15 dark:bg-[#0d160a] dark:text-slate-100"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeName === l.name ? l.name : `${l.nativeName} — ${l.name}`}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="press-bounce inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#d4af37] px-6 text-sm font-bold text-slate-950 shadow-md hover:bg-[#c39e2b] disabled:opacity-70 whitespace-nowrap"
            >
              <span>{loading ? t.hero.searchingBtn : t.hero.submitBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-3.5 dark:border-white/10">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t.hero.quickTryLabel}
            </span>
            {t.hero.quickPrompts.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setValidationError("");
                  onQuickPrompt(item);
                }}
                className="press-bounce rounded-lg border border-slate-300/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#2d5016] hover:text-[#2d5016] dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:hover:border-[#d4af37] dark:hover:text-[#d4af37] whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
}
```

### StatStrip
- Source: `frontend/src/components/StatStrip.jsx`
- Description: Horizontal stat card strip showing guide count, language count, area count, and emergency number
- Key props: `t`, `overview`, `onBrowseAll`, `onCycleAnswerLang`, `onFilterAreas`, `onOpenEmergency`
- Full source:

```jsx
import { BookOpen, Compass, Globe2, PhoneCall } from "lucide-react";
import { useScrollReveal } from "../hooks/useMotion.js";

export function StatStrip({
  t,
  overview,
  onBrowseAll,
  onCycleAnswerLang,
  onFilterAreas,
  onOpenEmergency
}) {
  const [ref, visible] = useScrollReveal(0.1);

  const cards = [
    {
      id: "guides",
      value: overview?.totalGuides ?? 40,
      label: t.stats.guidesLabel,
      sub: t.stats.guidesSub,
      icon: BookOpen,
      borderClass: "stat-card-border-green",
      iconWrapClass: "bg-[#2d5016]/10 text-[#2d5016] dark:bg-[#4f8a28]/20 dark:text-[#8fd158]",
      onClick: onBrowseAll
    },
    {
      id: "langs",
      value: overview?.languages?.length ?? 23,
      label: t.stats.langsLabel,
      sub: t.stats.langsSub,
      icon: Globe2,
      borderClass: "stat-card-border-gold",
      iconWrapClass: "bg-[#d4af37]/15 text-[#8a6d14] dark:bg-[#d4af37]/20 dark:text-[#e5c453]",
      onClick: onCycleAnswerLang
    },
    {
      id: "areas",
      value: overview?.categories?.length ?? 4,
      label: t.stats.areasLabel,
      sub: t.stats.areasSub,
      icon: Compass,
      borderClass: "stat-card-border-green",
      iconWrapClass: "bg-[#2d5016]/10 text-[#2d5016] dark:bg-[#4f8a28]/20 dark:text-[#8fd158]",
      onClick: onFilterAreas
    },
    {
      id: "sos",
      value: "112",
      label: t.stats.sosLabel,
      sub: t.stats.sosSub,
      icon: PhoneCall,
      borderClass: "stat-card-border-gold",
      iconWrapClass: "bg-[#b00020]/10 text-[#b00020] dark:bg-rose-500/20 dark:text-rose-400",
      onClick: onOpenEmergency
    }
  ];

  return (
    <section
      ref={ref}
      aria-label="Portal highlights"
      className="relative z-20 mx-auto -mt-14 max-w-7xl px-4 sm:px-6 lg:px-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={card.onClick}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`scroll-reveal ${visible ? "is-visible" : ""} hover-lift press-bounce ${card.borderClass} flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-lg dark:border-white/10 dark:bg-[#152112]`}
            >
              <span className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${card.iconWrapClass}`}>
                <Icon className="h-6 w-6" />
              </span>
              <span className="tabular-nums mb-1 text-3xl font-bold text-slate-900 dark:text-white">
                {card.value}
              </span>
              <span className="text-xs font-bold tracking-wider text-slate-700 uppercase dark:text-slate-200">
                {card.label}
              </span>
              <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {card.sub}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
```

### ServicesGrid
- Source: `frontend/src/components/ServicesGrid.jsx`
- Description: Grid of 6 service cards (Home Care, Outside & Transit, Banking & ATM, Hospital & Health, Study & Exams, Workplace & Skills)
- Key props: `t`, `onSelectService` (fn)
- Full source:

```jsx
import {
  BookOpen,
  Briefcase,
  Bus,
  HeartPulse,
  Home,
  Landmark
} from "lucide-react";
import { useScrollReveal } from "../hooks/useMotion.js";

const SERVICE_META = [
  {
    id: "home-care",
    icon: Home,
    iconWrap: "bg-emerald-50 text-[#2d5016] dark:bg-emerald-950/60 dark:text-[#8fd158]"
  },
  {
    id: "outside-transit",
    icon: Bus,
    iconWrap: "bg-amber-50 text-[#a07b15] dark:bg-amber-950/60 dark:text-[#e5c453]"
  },
  {
    id: "banking-atm",
    icon: Landmark,
    iconWrap: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400"
  },
  {
    id: "hospital-health",
    icon: HeartPulse,
    iconWrap: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400"
  },
  {
    id: "study-exams",
    icon: BookOpen,
    iconWrap: "bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-400"
  },
  {
    id: "work-skills",
    icon: Briefcase,
    iconWrap: "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-400"
  }
];

export function ServicesGrid({ t, onSelectService }) {
  const [ref, visible] = useScrollReveal(0.12);

  return (
    <section
      ref={ref}
      className="border-y border-slate-200/70 bg-white py-20 dark:border-white/10 dark:bg-[#10190d]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b8921f] dark:text-[#d4af37]">
            {t.services.eyebrow}
          </p>
          <h2 className="fluid-section-title mt-2 font-bold text-[#2d5016] dark:text-white">
            {t.services.title}
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            {t.services.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item, idx) => {
            const meta = SERVICE_META[idx] || SERVICE_META[0];
            const Icon = meta.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectService(item)}
                style={{ transitionDelay: `${idx * 55}ms` }}
                className={`scroll-reveal ${visible ? "is-visible" : ""} hover-lift press-bounce flex items-start gap-5 rounded-2xl border border-slate-200/80 bg-[#f9faf8] p-6 text-left dark:border-white/10 dark:bg-[#152112]`}
              >
                <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${meta.iconWrap}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

### useMotion (custom hooks)
- Source: `frontend/src/hooks/useMotion.js`
- Description: Custom React hooks for scroll reveal, parallax, and reduced-motion preference
- Key exports: `usePrefersReducedMotion()`, `useScrollReveal(threshold)`, `useParallax(speed)`
- Full source:

```js
import { useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function useScrollReveal(threshold = 0.14) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return [ref, visible];
}

export function useParallax(speed = 0.22) {
  const [offset, setOffset] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setOffset(0);
      return;
    }
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 700);
        setOffset(Math.round(y * speed));
        frame = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced, speed]);

  return offset;
}
```