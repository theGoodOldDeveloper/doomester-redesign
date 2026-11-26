"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";

const content = {
  hu: {
    h2a: "Képzeld el, hogy hazamész, és a lakásod",
    h2b: "pontosan tudja, mire van szükséged",
    p1: "— anélkül, hogy egyetlen gombot megnyomnál. Felkapcsolnak a megfelelő lámpák, kellemes a hőmérséklet, nem zúg feleslegesen semmi, és ha bármi gyanús történik, a telefonod szól helyetted is figyel. Röviden: a lakás dolgozik, te pedig élsz benne kényelmesen.",
    p2a: "Ezt tudja a Home Assistant-alapú okosotthon:",
    p2b: "összefogja az összes eszközödet egy helyre",
    p2c: ", és egyszerű, érthető szabályok szerint „összehangolja\" őket. Nem kell értened a technikai varázsszavakhoz – elég, ha azt meg tudod fogalmazni, mit szeretnél:",
    quotes: [
      "„Ha besötétedik, kapcsoljanak fel a lámpák.\"",
      "„Ha elmegyek otthonról, kapcsoljon ki minden, ami felesleges.\"",
      "„Ha mozgást érzékel a rendszer, jelezzen a telefonomra.\"",
    ],
    p3a: "Az okosotthon",
    p3b: "nem kütyügyűjtemény",
    p3c: ", hanem egy láthatatlan háttérrendszer, ami növeli a kényelmet, pénzt spórol, biztonságot ad — és mindezt úgy, hogy te döntöd el, mi történjen.",
    details: "Részletek →",
    modalTitle: "Mit tud valójában egy okosotthon?",
    m1: "– anélkül, hogy egyetlen gombot megnyomnál. Felkapcsolnak a megfelelő lámpák, kellemes a hőmérséklet, nem zúg feleslegesen semmi, és ha bármi gyanús történik, a telefonod szól helyetted is figyel. Röviden: a lakás dolgozik, te pedig élsz benne kényelmesen.",
    m2c: ", és egyszerű, érthető szabályok szerint „összehangolja\" őket.",
    m3c: ", hanem egy láthatatlan háttérrendszer, ami:",
    bullets: [
      "növeli a kényelmet (kevesebb kapcsolgatás, több automatizmus),",
      "pénzt spórol (fűtés, világítás, fogyasztás figyelése),",
      "biztonságot ad (értesítések ajtóról, ablakról, mozgásról),",
      "és mindezt úgy, hogy te döntöd el, mi történjen.",
    ],
    m4a: "A DOOMester abban segít, hogy ebből ne káosz, hanem",
    m4b: "józanul felépített, átlátható rendszer",
    m4c: " legyen. Az eredmény? Egy olyan otthon, ami alkalmazkodik hozzád – nem fordítva. És amikor először átéled, általában csak ennyit mondasz:",
    m4d: "„Miért nem így működött ez eddig is?\"",
    close: "Bezárás",
  },
  en: {
    h2a: "Imagine coming home, and your flat",
    h2b: "knows exactly what you need",
    p1: "— without you pressing a single button. The right lights switch on, the temperature is pleasant, nothing hums needlessly, and if anything suspicious happens, your phone speaks up — it keeps watch for you too. In short: the flat works, and you simply live in it comfortably.",
    p2a: "This is what a Home Assistant-based smart home can do:",
    p2b: "it brings all your devices together in one place",
    p2c: ", and “coordinates” them by simple, understandable rules. You don't need to understand the technical magic words – it's enough if you can put into words what you want:",
    quotes: [
      "“When it gets dark, the lights should come on.”",
      "“When I leave home, everything unnecessary should switch off.”",
      "“If the system detects motion, it should alert my phone.”",
    ],
    p3a: "A smart home is",
    p3b: "not a collection of gadgets",
    p3c: ", but an invisible background system that increases comfort, saves money, provides security — and does it all so that you decide what happens.",
    details: "Details →",
    modalTitle: "What can a smart home really do?",
    m1: "– without you pressing a single button. The right lights switch on, the temperature is pleasant, nothing hums needlessly, and if anything suspicious happens, your phone speaks up — it keeps watch for you too. In short: the flat works, and you simply live in it comfortably.",
    m2c: ", and “coordinates” them by simple, understandable rules.",
    m3c: ", but an invisible background system that:",
    bullets: [
      "increases comfort (less switching, more automation),",
      "saves money (monitoring heating, lighting, consumption),",
      "provides security (notifications about the door, window, motion),",
      "and does it all so that you decide what happens.",
    ],
    m4a: "DOOMester helps make this not chaos, but a",
    m4b: "soundly built, transparent system",
    m4c: ". The result? A home that adapts to you – not the other way round. And when you experience it for the first time, you usually only say:",
    m4d: "“Why didn't it work like this all along?”",
    close: "Close",
  },
};

export default function Description() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { lang } = useLanguage();
  const c = content[lang];

  return (
    <>
      <section className="container-custom py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header kártya */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className="relative rounded-2xl p-8 md:p-10 mb-6 overflow-hidden text-center"
            style={{ background: "linear-gradient(135deg, rgba(240,140,60,0.18) 0%, rgba(240,100,20,0.28) 40%, rgba(180,60,200,0.18) 100%)", border: "1px solid rgba(240,140,60,0.3)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-accent/10 via-transparent to-purple-soft/10 pointer-events-none" />
            <h2 className="relative z-10 text-2xl md:text-3xl font-extrabold text-cream font-manrope leading-snug">
              {c.h2a}{" "}
              <span className="text-amber-accent">{c.h2b}</span>
            </h2>
          </motion.div>

          <div
            className="bg-dark-card border border-card-border rounded-2xl p-7 md:p-10 cursor-pointer hover:border-amber-border transition-colors group"
            onClick={() => setIsModalOpen(true)}
          >
            <p className="font-lora text-base md:text-lg text-cream-muted leading-relaxed mb-4">
              {c.p1}
            </p>
            <p className="font-lora text-base md:text-lg text-cream-muted leading-relaxed mb-4">
              {c.p2a}{" "}
              <strong className="text-cream font-semibold">{c.p2b}</strong>
              {c.p2c}
            </p>
            <div className="space-y-2 my-5 pl-4 border-l-2 border-amber-border">
              {c.quotes.map((q) => (
                <p key={q} className="font-lora italic text-cream-muted text-base md:text-lg">{q}</p>
              ))}
            </div>
            <p className="font-lora text-base md:text-lg text-cream-muted leading-relaxed mb-5">
              {c.p3a}{" "}
              <strong className="text-cream font-semibold">{c.p3b}</strong>
              {c.p3c}
            </p>

            <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-amber-accent group-hover:text-amber-light transition-colors font-syne">
              {c.details}
            </span>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-dark-2 border border-card-border rounded-2xl shadow-large max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative bg-dark-3 border-b border-amber-border rounded-t-2xl p-6 md:p-8">
                <div className="absolute left-0 top-0 w-40 h-full bg-[rgba(240,140,60,0.06)] pointer-events-none rounded-tl-2xl" />
                <div className="flex items-start justify-between gap-4 relative">
                  <h3 className="text-lg md:text-xl font-extrabold text-cream font-manrope">
                    {c.modalTitle}
                  </h3>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    aria-label={c.close}
                    className="w-8 h-8 rounded-lg bg-amber-dim border border-amber-border text-amber-accent flex items-center justify-center hover:bg-[rgba(240,140,60,0.2)] transition-colors text-lg font-bold flex-shrink-0"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="p-6 md:p-8 space-y-4 text-cream-muted font-lora text-base leading-relaxed">
                <p>{c.m1}</p>
                <p>
                  {c.p2a}{" "}
                  <strong className="text-cream">{c.p2b}</strong>
                  {c.m2c}
                </p>
                <p>
                  {c.p3a} <strong className="text-cream">{c.p3b}</strong>
                  {c.m3c}
                </p>
                <ul className="space-y-2 pl-4">
                  {c.bullets.map((item, i) => (
                    <li key={i} className="relative pl-4">
                      <span className="absolute left-0 top-1 text-amber-accent text-[10px] font-syne">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p>
                  {c.m4a}{" "}
                  <strong className="text-cream">{c.m4b}</strong>
                  {c.m4c}{" "}
                  <em>{c.m4d}</em>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
