import { PhoneCall } from "lucide-react";
import { BrandEmblem } from "./BrandEmblem.jsx";

export function Footer({ t, onSelectCategory, onOpenEmergency }) {
  return (
    <footer className="bg-[#0a1a05] pb-14 pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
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

          {/* Column 2: Quick Life Areas */}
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

          {/* Column 3: Helplines */}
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

          {/* Column 4: About */}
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
