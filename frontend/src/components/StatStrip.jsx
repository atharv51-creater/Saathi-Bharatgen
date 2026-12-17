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
              <span
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${card.iconWrapClass}`}
              >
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
