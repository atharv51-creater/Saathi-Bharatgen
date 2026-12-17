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
      {/* Compact floating SOS trigger keeping mobile sticky cap under 15% */}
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
                <h2
                  id="emergency-dialog-title"
                  className="text-xl font-bold text-[#b00020] dark:text-rose-400"
                >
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
