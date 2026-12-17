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
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${meta.iconWrap}`}
                >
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
