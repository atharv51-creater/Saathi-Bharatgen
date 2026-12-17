import { useEffect, useState } from "react";
import {
  Bookmark,
  Check,
  Copy,
  SearchX,
  Volume2,
  VolumeX
} from "lucide-react";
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
  const [selectedSource, setSelectedSource] = useState("");
  const [sourceExpanded, setSourceExpanded] = useState(false);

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

  const sourceCounts = overviewEntries.reduce((acc, e) => {
    acc[e.source] = (acc[e.source] || 0) + 1;
    return acc;
  }, {});
  const uniqueSources = Object.entries(sourceCounts)
    .sort(([, a], [, b]) => b - a)
    .map(([source]) => source);

  const filteredBrowseItems = browseItems.filter(
    (item) => !selectedSource || item.source === selectedSource
  );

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
        ? filteredBrowseItems
        : savedItems;

  return (
    <section
      id="workspace"
      className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-10"
    >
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
          {/* 23-Language Selector right inside the workspace */}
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

          {/* Segmented view tabs */}
          <div
            role="tablist"
            aria-label="Guide view modes"
            className="inline-flex w-fit rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-white/10 dark:bg-[#152112]"
          >
            {[
              { id: "search", label: t.workspace.tabs.search },
              {
                id: "browse",
                label: `${t.workspace.tabs.browse} (${overviewEntries.length})`
              },
              {
                id: "saved",
                label: `${t.workspace.tabs.saved} (${savedIds.length})`
              }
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

      {/* Category filter bar for Browse mode */}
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

      {/* Data source filter for Browse mode — limits direct display, "more" reveals the rest */}
      {activeView === "browse" && uniqueSources.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span
            className="text-xs font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap"
          >
            {t.workspace.sourceFilter}:
          </span>
          <button
            type="button"
            onClick={() => setSelectedSource("")}
            className={`press-bounce rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              !selectedSource
                ? "border-[#2d5016] bg-[#2d5016] text-white dark:border-[#d4af37] dark:bg-[#d4af37] dark:text-slate-950"
                : "border-slate-200 bg-white text-slate-700 hover:border-[#2d5016] dark:border-white/10 dark:bg-[#152112] dark:text-slate-200 dark:hover:border-[#d4af37]"
            }`}
          >
            {t.workspace.filterAll}
          </button>
          {uniqueSources.slice(0, 2).map((source) => (
            <button
              key={source}
              type="button"
              onClick={() => setSelectedSource(source)}
              className={`press-bounce rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap truncate max-w-[220px] transition-colors ${
                selectedSource === source
                  ? "border-[#2d5016] bg-[#2d5016] text-white dark:border-[#d4af37] dark:bg-[#d4af37] dark:text-slate-950"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#2d5016] dark:border-white/10 dark:bg-[#152112] dark:text-slate-200 dark:hover:border-[#d4af37]"
              }`}
              title={source}
            >
              {source}
            </button>
          ))}
          {uniqueSources.length > 2 && (
            <button
              type="button"
              onClick={() => setSourceExpanded((prev) => !prev)}
              className="press-bounce rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors border-slate-200 bg-white text-slate-700 hover:border-[#2d5016] dark:border-white/10 dark:bg-[#152112] dark:text-slate-200 dark:hover:border-[#d4af37]"
            >
              {sourceExpanded
                ? t.workspace.lessSources
                : t.workspace.moreSources(uniqueSources.length - 2)}
            </button>
          )}
          {sourceExpanded &&
            uniqueSources.slice(2).map((source) => (
              <button
                key={source}
                type="button"
                onClick={() => setSelectedSource(source)}
                className="press-bounce rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap truncate max-w-[220px] transition-colors border-slate-200 bg-white text-slate-700 hover:border-[#2d5016] dark:border-white/10 dark:bg-[#152112] dark:text-slate-200 dark:hover:border-[#d4af37]"
                title={source}
              >
                {source}
              </button>
            ))}
        </div>
      )}

      {/* View Content with smooth transition */}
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
              const speechCode =
                itemLang === "hi" ? "hi-IN" : itemLang === "mr" ? "mr-IN" : "en-IN";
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
                          handleSpeak(
                            item.id,
                            `${item.title}. ${item.steps}. ${item.say}`,
                            speechCode
                          )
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
