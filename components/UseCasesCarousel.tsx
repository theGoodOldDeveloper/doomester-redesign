"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { useLanguage } from "@/lib/LanguageContext";

interface Slide {
  badge: string;
  situation: string;
  solution: string;
  result: string;
}

const slidesHu: Slide[] = [
  {
    badge: "🏡 Kisgyermekes família · Gyöngyös",
    situation: `Reggel mindenki rohan, senki nem tudja kinek mi a feladata. A gyerekek iskolába, apa munkába, anya egyszerre mindenütt. Közben valaki nyitva hagyta a kaput, a fürdőszobai lámpa ég, és a „bezártad a kocsit?\" kérdés még autóból is elhangzik.`,
    solution: `Reggeli rutin automatizálás: 6:30-kor a HA felemeli a fűtést, 7:00-kor bekapcsol a fürdőszobában a fűtés. Ha a gyerek hazaér az iskolából, telefon értesítés: „Bence hazaért.\" A kaput? Telefonról 2 másodperc alatt megnézheted.`,
    result: `Az anya az első héten azt mondta: „Miért nem csináltuk ezt meg korábban?\" A reggeli rutin azóta 15 perccel rövidebb lett.`,
  },
  {
    badge: "🏖️ Nyaraló dilemma · 1 hetes távollét",
    situation: `Egész évben tervezi az ember, majd az egész vakáción azon rágja az agyát: „Biztosan bezártam?\" „Mindent lekapcsoltam?\" A strandolás ott, az aggódás itt.`,
    solution: `Távollét mód — ami nem kell, nem üzemel. Este véletlenszerűen kapcsolgatnak a villanyok, mintha otthon lennél. Hazainduláskor egy kattintás a telefonon: az élet visszaáll a régi kerékvágásba — mire megérkezel, minden a helyén van.`,
    result: `„A következő nyaralón csak a strandot néztem, nem a telefont. Na jó, egyszer azért megnéztem — de csak mert akartam, nem mert kellett.\"`,
  },
  {
    badge: "🚗 A felesleges visszafordulás",
    situation: `Mindenki ismeri. Félúton az autóban felvillan: a hajsütővas! Megfordulsz, visszamész, és persze ki volt kapcsolva. Évente 6–8 felesleges visszafordulás, stressz, elveszett idő.`,
    solution: `A HA figyeli a konnektort. Ha nem kapcsolod ki indulás előtt, 5 perccel később értesítés jön. Ha nem reagálsz — távolról lekapcsolja. Nincs visszafordulás, nincs aggódás.`,
    result: `„Évi kb. 8 visszafordulástól szabadultam meg. Már az időmegtakarítás is megérte.\"`,
  },
  {
    badge: "🏠 Kiadó lakás · Eger",
    situation: `Airbnb-s lakás: minden vendégváltásnál ott kell lenni kulccsal. Ha a vendég elkésik, az ember vár. Ha a bérbeadó nem ér rá, szervezési rémálom.`,
    solution: `Okos zár + HA. Minden vendégnek egyedi, időkorlátozott kód a foglalás idejére. Megérkezéskor értesítés, távozáskor automatikusan törlődik a kód. A fűtés 2 órával a foglalás előtt beindul.`,
    result: `A bérbeadó azóta kulcs nélkül üzemelteti a lakást. „Legutóbb Görögországból adtam ki egy hétvégét. Semmi gond nem volt.\"`,
  },
  {
    badge: "👴 Gondoskodó gyerek · Hatvan",
    situation: `Szülők 70+ évesek, egyedül laknak. A gyerek aggódik, de nem tud minden nap odamenni. Rendben van-e Anya? Felkelt-e? Nem esett-e el?`,
    solution: `Mozgásérzékelők a lakásban. Ha délelőtt 10-ig nincs mozgás, automatikus üzenet a gyereknek. Ráadásul van egy egyszerű „Jól vagyok\" gomb, amit a szülő minden reggel megnyom.`,
    result: `„Apa büszke, hogy okosotthonban lakik. Én meg végre tudok aludni.\"`,
  },
  {
    badge: "🌿 Sok app, nulla kényelem · Újépítésű ház",
    situation: `Új ház, okos eszközök — de 5 különböző appban szétszórva. Klíma itt, fűtés ott, villanyok amott. Fizet az ember a kényelemért, aztán ugyanolyan kényelmetlenül él.`,
    solution: `A HA összefogja az összeset. Klíma leáll ha nyitva marad az ablak. Locsoló nem indul ha esett. Fűtés lejjebb megy ha mindenki elment. Minden eszköz egy képernyőn, egymással kommunikálva.`,
    result: `Első télen akár 20–25%-os fűtésmegtakarítás — a tényleges összeg a ház méretétől függ. „A rendszer néhány év alatt kijön magából — utána csak spórolok.\"`,
  },
];

const slidesEn: Slide[] = [
  {
    badge: "🏡 Family with young kids · Gyöngyös",
    situation: `Mornings are a rush, nobody knows whose job is what. The kids off to school, dad to work, mum everywhere at once. Meanwhile someone left the gate open, the bathroom light is on, and the question “did you lock the car?” gets asked even from inside the car.`,
    solution: `Morning routine automation: at 6:30 HA turns up the heating, at 7:00 the bathroom heating switches on. When the child gets home from school, a phone notification: “Bence is home.” The gate? You can check it from your phone in 2 seconds.`,
    result: `In the first week the mother said: “Why didn't we do this sooner?” The morning routine has been 15 minutes shorter ever since.`,
  },
  {
    badge: "🏖️ Holiday dilemma · 1 week away",
    situation: `You plan all year, then spend the whole holiday racking your brain: “Did I lock up?” “Did I switch everything off?” Beach time there, worry time back home.`,
    solution: `Away mode — whatever isn't needed doesn't run. In the evening the lights switch on and off at random, as if you were home. When heading home, one tap on your phone: life returns to its old routine — by the time you arrive, everything is in place.`,
    result: `“On the next holiday I only looked at the beach, not my phone. OK, I did check once — but only because I wanted to, not because I had to.”`,
  },
  {
    badge: "🚗 The needless U-turn",
    situation: `Everyone knows it. Halfway down the road it flashes into your mind: the hair straightener! You turn around, drive back, and of course it was switched off. 6–8 needless U-turns a year, stress, lost time.`,
    solution: `HA watches the socket. If you don't switch it off before leaving, a notification arrives 5 minutes later. If you don't react — it switches it off remotely. No U-turn, no worrying.`,
    result: `“I got rid of about 8 U-turns a year. The time saved alone was worth it.”`,
  },
  {
    badge: "🏠 Rental flat · Eger",
    situation: `Airbnb flat: at every guest change you have to be there with the key. If the guest is late, you wait. If the landlord isn't free, it's an organisational nightmare.`,
    solution: `Smart lock + HA. Every guest gets a unique, time-limited code for the duration of the booking. A notification on arrival, and the code is deleted automatically on departure. The heating switches on 2 hours before the booking.`,
    result: `Since then the landlord has run the flat without keys. “Last time I handed over a weekend from Greece. No problem at all.”`,
  },
  {
    badge: "👴 Caring child · Hatvan",
    situation: `The parents are 70+ and live alone. Their child worries but can't be there every day. Is Mum all right? Has she got up? Hasn't she fallen?`,
    solution: `Motion sensors in the flat. If there's no movement by 10 in the morning, an automatic message goes to the child. There's also a simple “I'm fine” button that the parent presses every morning.`,
    result: `“Dad is proud to live in a smart home. And I can finally sleep.”`,
  },
  {
    badge: "🌿 Lots of apps, zero comfort · New-build house",
    situation: `New house, smart devices — but scattered across 5 different apps. A/C here, heating there, lights over there. You pay for comfort, then live just as inconveniently.`,
    solution: `HA ties everything together. The A/C stops if a window is left open. The sprinkler doesn't start if it has rained. The heating goes lower when everyone has left. All devices on one screen, talking to each other.`,
    result: `Up to 20–25% heating savings in the first winter — the actual amount depends on the size of the house. “The system pays for itself in a few years — after that I'm just saving.”`,
  },
];

const labels = {
  hu: {
    label: "Valós esetek",
    h2: "Felhasználói esetek",
    situation: "A helyzet:",
    solution: "A megoldás:",
    result: "Az eredmény:",
    prev: "Előző",
    next: "Következő",
    caseN: (n: number) => `${n}. eset`,
  },
  en: {
    label: "Real cases",
    h2: "User cases",
    situation: "The situation:",
    solution: "The solution:",
    result: "The result:",
    prev: "Previous",
    next: "Next",
    caseN: (n: number) => `Case ${n}`,
  },
};

export default function UseCasesCarousel() {
  const { lang } = useLanguage();
  const slides = lang === "en" ? slidesEn : slidesHu;
  const t = labels[lang];
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [maxHeight, setMaxHeight] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slidesHu.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slidesHu.length) % slidesHu.length), []);

  // Measure all slides to find the tallest
  useEffect(() => {
    if (!measureRef.current) return;
    const children = measureRef.current.children;
    let tallest = 0;
    for (let i = 0; i < children.length; i++) {
      tallest = Math.max(tallest, (children[i] as HTMLElement).offsetHeight);
    }
    setMaxHeight(tallest);
  }, [lang]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPaused, next]);

  const slide = slides[current];

  return (
    <section id="esetek" className="container-custom py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label mb-4">{t.label}</div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-cream tracking-tight leading-[1.25] mb-10 pb-1 font-manrope">
          {t.h2}
        </h2>

        {/* Hidden measurement container */}
        <div ref={measureRef} className="absolute invisible pointer-events-none max-w-3xl w-full" style={{ left: "-9999px" }}>
          {slides.map((s, i) => (
            <div key={i} className="bg-dark-card border border-card-border rounded-2xl p-6 md:p-10">
              <span className="inline-block bg-amber-dim border border-amber-border text-amber-accent text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full mb-6 font-syne">
                {s.badge}
              </span>
              <div className="space-y-5">
                <div className="border-l-2 border-amber-accent pl-4">
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-amber-accent mb-1.5 font-syne">{t.situation}</p>
                  <p className="text-cream-muted font-lora text-base leading-relaxed">{s.situation}</p>
                </div>
                <div className="border-l-2 border-purple-soft pl-4">
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-purple-soft mb-1.5 font-syne">{t.solution}</p>
                  <p className="text-cream-muted font-lora text-base leading-relaxed">{s.solution}</p>
                </div>
                <div className="border-l-2 border-[rgba(100,200,100,0.5)] pl-4">
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[rgba(140,220,140,0.8)] mb-1.5 font-syne">{t.result}</p>
                  <p className="text-cream-muted font-lora text-base leading-relaxed">{s.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl" style={maxHeight ? { minHeight: maxHeight } : undefined}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="bg-dark-card border border-card-border rounded-2xl p-6 md:p-10"
              >
                <span className="inline-block bg-amber-dim border border-amber-border text-amber-accent text-[10px] font-bold tracking-[0.1em] uppercase px-3 py-1.5 rounded-full mb-6 font-syne">
                  {slide.badge}
                </span>

                <div className="space-y-5">
                  <div className="border-l-2 border-amber-accent pl-4">
                    <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-amber-accent mb-1.5 font-syne">{t.situation}</p>
                    <p className="text-cream-muted font-lora text-base leading-relaxed">{slide.situation}</p>
                  </div>
                  <div className="border-l-2 border-purple-soft pl-4">
                    <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-purple-soft mb-1.5 font-syne">{t.solution}</p>
                    <p className="text-cream-muted font-lora text-base leading-relaxed">{slide.solution}</p>
                  </div>
                  <div className="border-l-2 border-[rgba(100,200,100,0.5)] pl-4">
                    <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[rgba(140,220,140,0.8)] mb-1.5 font-syne">{t.result}</p>
                    <p className="text-cream-muted font-lora text-base leading-relaxed">{slide.result}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-6">
            <button
              onClick={prev}
              aria-label={t.prev}
              className="w-10 h-10 rounded-full bg-dark-card border border-card-border flex items-center justify-center text-cream-muted hover:text-amber-accent hover:border-amber-border transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2 items-center">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={t.caseN(i + 1)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 h-2.5 bg-amber-accent"
                      : "w-2.5 h-2.5 bg-[rgba(255,255,255,0.1)] hover:bg-amber-dim"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label={t.next}
              className="w-10 h-10 rounded-full bg-dark-card border border-card-border flex items-center justify-center text-cream-muted hover:text-amber-accent hover:border-amber-border transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
