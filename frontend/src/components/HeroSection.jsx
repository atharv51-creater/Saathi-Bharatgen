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
      {/* Parallax Background Media with Zero-Broken-Image fallback */}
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

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <p className="mb-3 text-sm font-semibold tracking-wider text-[#d4af37] uppercase">
            {t.hero.kicker}
          </p>

          {/* Kinetic split-text headline */}
          <h1
            key={uiLang}
            className="fluid-hero-title mb-5 font-bold tracking-tight text-white"
          >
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

        {/* Integrated Saathi Search Console */}
        <form
          onSubmit={handleSubmit}
          className="glass-card max-w-4xl rounded-2xl border border-white/25 p-5 sm:p-6 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="saathi-query"
              className="text-sm font-semibold text-slate-900 dark:text-white"
            >
              {t.hero.formLabel}
            </label>
            <span className="tabular-nums text-xs font-medium text-slate-500 dark:text-slate-300">
              {query.length}/300
            </span>
          </div>

          <div className="relative mb-4">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400"
            />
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
              <label
                htmlFor="saathi-category"
                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
                {t.hero.categoryLabel}
              </label>
              <select
                id="saathi-category"
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 dark:border-white/15 dark:bg-[#0d160a] dark:text-slate-100"
              >
                {Object.entries(t.categories).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="saathi-answer-lang"
                className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300"
              >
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

          {/* Quick-try example buttons */}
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
