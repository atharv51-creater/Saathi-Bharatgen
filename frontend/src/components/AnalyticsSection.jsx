import { useState } from "react";
import { Activity, CheckCircle2, Clock, PieChart } from "lucide-react";
import { useScrollReveal } from "../hooks/useMotion.js";
import { SUPPORTED_LANGUAGES } from "../languages.js";

const CAT_COLORS = {
  home: "#2d5016",
  outside: "#d4af37",
  bank: "#2563eb",
  study: "#7c3aed"
};

export function AnalyticsSection({
  t,
  overview,
  answerLang,
  onSelectLanguage,
  onSelectCategory
}) {
  const [ref, visible] = useScrollReveal(0.15);
  const [activeSlice, setActiveSlice] = useState(null);

  const categories = overview?.categories || [
    { id: "home", count: 10, percentage: 25 },
    { id: "outside", count: 10, percentage: 25 },
    { id: "bank", count: 10, percentage: 25 },
    { id: "study", count: 10, percentage: 25 }
  ];
  const total = overview?.totalGuides || 40;
  const checkedCount = overview?.checkedCount || 0;
  const checkedPct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;

  const segments = categories.map((cat) => {
    const fraction = total > 0 ? cat.count / total : 0.25;
    const arcLen = fraction * circumference;
    const dashOffset = -runningOffset;
    runningOffset += arcLen;
    return {
      ...cat,
      color: CAT_COLORS[cat.id] || "#2d5016",
      arcLen,
      dashOffset
    };
  });

  const activeSegment = segments.find((s) => s.id === activeSlice);

  return (
    <section
      id="insights"
      ref={ref}
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b8921f] dark:text-[#d4af37]">
          {t.analytics.eyebrow}
        </p>
        <h2 className="fluid-section-title mt-2 font-bold text-[#2d5016] dark:text-white">
          {t.analytics.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
        {/* Left: Interactive Animated SVG Doughnut Chart */}
        <div
          className={`scroll-reveal ${visible ? "is-visible" : ""} glass-card flex flex-col justify-between rounded-3xl border border-slate-200/80 p-8 shadow-sm dark:border-white/10`}
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#2d5016] dark:text-white">
                {t.analytics.chartTitle}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.analytics.chartHint}
              </p>
            </div>
            <PieChart className="h-6 w-6 text-slate-400" aria-hidden="true" />
          </div>

          <div className="relative mx-auto my-4 h-60 w-60">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label={t.analytics.chartTitle}>
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="transparent"
                stroke="currentColor"
                strokeWidth="12"
                className="text-slate-200/70 dark:text-white/10"
              />
              {segments.map((seg) => {
                const isHovered = activeSlice === seg.id;
                return (
                  <circle
                    key={seg.id}
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth={isHovered ? "14" : "12"}
                    strokeDasharray={`${visible ? seg.arcLen : 0} ${circumference}`}
                    strokeDashoffset={seg.dashOffset}
                    style={{
                      transition:
                        "stroke-dasharray 850ms cubic-bezier(0.16, 1, 0.3, 1), stroke-width 180ms ease"
                    }}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveSlice(seg.id)}
                    onMouseLeave={() => setActiveSlice(null)}
                    onClick={() => onSelectCategory(seg.id)}
                  />
                );
              })}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="tabular-nums text-4xl font-bold text-slate-900 dark:text-white">
                {activeSegment ? activeSegment.count : total}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300">
                {activeSegment
                  ? t.categories[activeSegment.id]
                  : t.analytics.chartCenterLabel}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {segments.map((seg) => (
              <button
                key={seg.id}
                type="button"
                onMouseEnter={() => setActiveSlice(seg.id)}
                onMouseLeave={() => setActiveSlice(null)}
                onClick={() => onSelectCategory(seg.id)}
                className={`press-bounce flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                  activeSlice === seg.id
                    ? "border-[#2d5016] bg-[#2d5016]/5 dark:border-[#d4af37] dark:bg-white/10"
                    : "border-slate-200/80 bg-white/60 hover:border-slate-300 dark:border-white/10 dark:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="truncate">{t.categories[seg.id]}</span>
                </span>
                <span className="tabular-nums font-bold text-slate-900 dark:text-white">
                  {seg.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Language & Review Readiness + 23-Language Interactive Selector */}
        <div
          style={{ transitionDelay: "90ms" }}
          className={`scroll-reveal ${visible ? "is-visible" : ""} glass-card flex flex-col justify-between rounded-3xl border border-slate-200/80 p-8 shadow-sm dark:border-white/10`}
        >
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#2d5016] dark:text-white">
                {t.analytics.readinessTitle}
              </h3>
              <Activity className="h-6 w-6 text-slate-400" aria-hidden="true" />
            </div>

            <div className="space-y-5">
              {t.analytics.readinessItems.map((item) => (
                <div key={item.key} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#2d5016] dark:text-[#8fd158] whitespace-nowrap">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span className="tabular-nums">{item.status}</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#2d5016] dark:bg-[#65a832]"
                      style={{
                        width: visible ? `${item.pct}%` : "0%",
                        transition: "width 750ms cubic-bezier(0.16, 1, 0.3, 1)"
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* Specialist Review Progress */}
              <div className="space-y-1.5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    {t.analytics.expertReviewLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#9a7612] dark:text-[#e5c453]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span className="tabular-nums">
                      {t.analytics.expertStatusPending(checkedCount, total)}
                    </span>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#d4af37]"
                    style={{
                      width: visible ? `${Math.max(checkedPct, 8)}%` : "0%",
                      transition: "width 850ms cubic-bezier(0.16, 1, 0.3, 1)"
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 23-Language Matrix */}
          <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-white/10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {t.analytics.languagesMatrixTitle}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const active = answerLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onSelectLanguage(lang.code)}
                    className={`press-bounce flex items-center justify-between gap-1 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors ${
                      active
                        ? "border-[#2d5016] bg-[#2d5016] font-bold text-white dark:border-[#d4af37] dark:bg-[#d4af37] dark:text-slate-950"
                        : "border-slate-200/80 bg-white/70 text-slate-700 hover:border-[#2d5016] dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-[#d4af37]"
                    }`}
                  >
                    <span className="truncate">{lang.name}</span>
                    <span
                      lang={lang.code}
                      className={`truncate text-[11px] ${
                        active ? "opacity-90" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {lang.nativeName !== lang.name ? lang.nativeName : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
