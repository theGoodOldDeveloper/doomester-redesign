"use client";

import { useLanguage, type Lang } from "@/lib/LanguageContext";

const options: { code: Lang; label: string; name: string }[] = [
  { code: "hu", label: "HU", name: "Magyar" },
  { code: "en", label: "EN", name: "English" },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Nyelv / Language"
      className="inline-flex items-center border border-amber-border rounded-full p-0.5 bg-dark-card"
    >
      {options.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          aria-label={o.name}
          aria-pressed={lang === o.code}
          onClick={() => setLang(o.code)}
          className={`text-[11px] font-bold tracking-[0.1em] uppercase px-3 py-1 rounded-full transition-colors font-syne ${
            lang === o.code
              ? "bg-amber-accent text-dark"
              : "text-cream-muted hover:text-amber-accent"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
