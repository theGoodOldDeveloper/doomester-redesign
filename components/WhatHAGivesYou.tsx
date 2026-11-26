"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SectionModal from "./SectionModal";
import { useLanguage } from "@/lib/LanguageContext";

interface Tab {
  id: string;
  label: string;
  title: string;
  intro: string;
  features: string[];
  modalContent: React.ReactNode;
}

const tabsHu: Tab[] = [
  {
    id: "nyugalom",
    label: "Nyugalom 😌",
    title: "A legnagyobb ajándék: nem kell aggódnod",
    intro: "Lekapcsoltam a vasalót? Bezártam a kaput? Megvan a gyerek? Egy pillantás, és tudod. Vagy a HA maga szól, ha valami nincs rendben.",
    features: [
      "Értesítés ha a kapu nyitva marad — és hangosan is szól, ha 10 perce nem csukják be",
      "Automatikus lekapcsolás ha mindenki elhagyta az otthont",
      "„Gyerek hazaért\" értesítés a telefonra",
      "Vasaló, hajsütővas — távolról is lekapcsolható",
      "Kamera live nézet a telefonon, bárhonnan",
    ],
    modalContent: (
      <>
        <p>
          A legtöbb okosotthon-megrendelő ezzel az érzéssel indul: szeretnék végre tudni, mi
          történik otthon, amikor nem vagyok ott. Ez pontosan az, amit a rendszer megold.
        </p>
        <p>
          Nem kell visszafordulni az autóval. Nem kell a sógornőt felhívni, hogy menjen el
          ellenőrizni. Nem kell az egész nyaralás alatt azon rágódni, hogy bezártam-e a kaput.
          A HA figyeli az egészet — és csak akkor szól, amikor valóban szükséges. Nem minden
          5 másodpercben riadóztat, hanem emberséges logikával: figyelmeztet, majd ha nem
          reagálsz, hangosan szól.
        </p>
      </>
    ),
  },
  {
    id: "sporalas",
    label: "Spórolás ⚡",
    title: "Havonta több ezer forint — automatikusan",
    intro: "Az okosotthon nem csak kényelmet hoz — visszahozza a befektetést is. Teljesen automatikusan, anélkül, hogy gondolni kellene rá.",
    features: [
      "Fűtés csak ott fűt, ahol valóban tartózkodtok — üres szobát nem",
      "Klíma és fűtés leáll, ha nyitva felejtitek az ablakot",
      "Locsoló nem indul el, ha az előző nap esett",
      "Bojler csak akkor melegít, amikor valóban szükség van rá",
      "Minden villany automatikusan lekapcsol, ha mindenki elmegy",
    ],
    modalContent: (
      <>
        <p>
          Az energiamegtakarítás az okosotthon egyik legkézzelfoghatóbb hozadéka. A fűtés és
          hűtés teszi ki a legtöbb háztartás villanyszámlájának 50-60%-át — és a legtöbb esetben
          ezek az eszközök akkor is üzemelnek, amikor nem kellene.
        </p>
        <p>
          A DOOMester rendszer okosan kezeli ezeket: csak ott és csak akkor fűt, ahol és amikor
          valóban szükséges. Egy átlagos háztartásban ez évi 40.000–80.000 forint megtakarítást
          jelent — és ez nem marketing fogás, hanem valós, mérhető eredmény.
        </p>
      </>
    ),
  },
  {
    id: "egyszeruseg",
    label: "Egyszerűség 🎛️",
    title: "Egyszer beállítva — örökre működik",
    intro: "Nem kell értened a technikához. Nem kell emlékezned semmire. A rendszer csinálja, te csak élvezed.",
    features: [
      "\"Jó éjt\" gomb: minden lekapcsol, riasztás élesedik, klíma éjszakai módba vált",
      "Magyar hangutasítások, helyi feldolgozással — internet nélkül is",
      "A fizikai kapcsolók megmaradnak — ha lefagy valami, azok is működnek",
      "A párod és a gyerekeid is tudják használni, külön profilokkal",
      "Távolról is vezérelhető — nyaralásból is",
    ],
    modalContent: (
      <>
        <p>
          Az egyik leggyakoribb félelem: mi van, ha bonyolult? Mi van, ha a feleségem/férjem/szülőm
          nem tudja használni? Ez a kérdés jogos — és pont erre terveztem a DOOMester rendszert.
        </p>
        <p>
          Minden rendszert úgy állítok be, hogy a legkevésbé tech-barátos családtag is kényelmesen
          kezelje. Egyszerű ikonok, magyar feliratok, nagy gombok. A fizikai kapcsolók nem tűnnek el
          — ha valaki nem akar appot, a hagyományos módszer is működik. Az okosotthon segítség, nem akadály.
        </p>
      </>
    ),
  },
  {
    id: "biztonság",
    label: "Biztonság 🔐",
    title: "Otthonod védi magát — és téged értesít",
    intro: "Mozgásérzékelők, ajtószenzorok, kamerák — mind egy rendszerben, okos logikával. Nem riadóztat feleslegesen, de ha kell, azonnal szól.",
    features: [
      "Mozgásérzékelők az ajtóknál, értesítés ha illetéktelen belép",
      "Okos riasztó, amit te élesítesz — telefonról bárhonnan",
      "Kamera mozgásra fotót küld a telefonra",
      "Ha sokáig nem érzékel mozgást (pl. idős szülőknél), jelzés",
      "Szimulált jelenlét: véletlenszerű fénykapcsolgatás távollét alatt",
    ],
    modalContent: (
      <>
        <p>
          A biztonság nem azt jelenti, hogy minden percben riadót kapsz. A jól beállított
          okosotthon tudja a különbséget: a háziállat mozgása más, mint egy illetéktelen belépő.
          Az automatizálások okos logikával szűrik a valódi riasztásokat.
        </p>
        <p>
          Ráadásul a rendszer aktívan védi az otthonod távolléted idején: véletlenszerűen
          kapcsolgatja a lámpákat, mintha otthon lennél. Nem kell drága biztonsági céget fogadni
          — a rendszer maga figyel, te pedig bárhonnan látod mi történik.
        </p>
      </>
    ),
  },
];

const tabsEn: Tab[] = [
  {
    id: "nyugalom",
    label: "Peace of mind 😌",
    title: "The greatest gift: no need to worry",
    intro: "Did I switch off the iron? Did I lock the gate? Are the kids home? One glance and you know. Or HA itself speaks up when something isn't right.",
    features: [
      "Notification if the gate stays open — and it speaks out loud if it hasn't been closed for 10 minutes",
      "Automatic shut-off when everyone has left home",
      "“Kid's home” notification on your phone",
      "Iron, hair straightener — can be switched off remotely",
      "Live camera view on your phone, from anywhere",
    ],
    modalContent: (
      <>
        <p>
          Most smart home customers start with this feeling: they finally want to know what&apos;s
          happening at home when they&apos;re not there. That&apos;s exactly what the system solves.
        </p>
        <p>
          No need to turn the car around. No need to call your sister-in-law to go and check. No
          need to brood over whether you locked the gate for the whole holiday. HA watches over
          everything — and only speaks up when it&apos;s truly necessary. It doesn&apos;t sound the alarm
          every 5 seconds, but uses humane logic: it warns you first, and if you don&apos;t react, it
          speaks up loudly.
        </p>
      </>
    ),
  },
  {
    id: "sporalas",
    label: "Savings ⚡",
    title: "Several thousand forints a month — automatically",
    intro: "A smart home doesn't just bring comfort — it pays back the investment too. Completely automatically, without you having to think about it.",
    features: [
      "Heating only heats where you actually are — not empty rooms",
      "A/C and heating switch off if you leave a window open",
      "The sprinkler doesn't start if it rained the day before",
      "The boiler only heats when it's really needed",
      "All lights switch off automatically when everyone leaves",
    ],
    modalContent: (
      <>
        <p>
          Energy saving is one of the most tangible benefits of a smart home. Heating and cooling
          make up 50–60% of most households&apos; electricity bills — and in most cases these devices
          run even when they shouldn&apos;t.
        </p>
        <p>
          The DOOMester system manages them smartly: it heats only where and when it&apos;s actually
          needed. In an average household this means savings of 40,000–80,000 HUF a year — and
          that&apos;s not a marketing trick, but a real, measurable result.
        </p>
      </>
    ),
  },
  {
    id: "egyszeruseg",
    label: "Simplicity 🎛️",
    title: "Set up once — works forever",
    intro: "You don't need to understand the tech. You don't need to remember anything. The system does it, you just enjoy it.",
    features: [
      "“Good night” button: everything switches off, the alarm arms, the A/C goes into night mode",
      "Hungarian voice commands, processed locally — even without internet",
      "Physical switches stay — if something freezes, they still work",
      "Your partner and kids can use it too, with separate profiles",
      "Controllable remotely — even from your holiday",
    ],
    modalContent: (
      <>
        <p>
          One of the most common fears: what if it&apos;s complicated? What if my wife/husband/parent
          can&apos;t use it? That&apos;s a fair question — and exactly what I designed the DOOMester system
          for.
        </p>
        <p>
          I set up every system so that even the least tech-friendly family member can use it
          comfortably. Simple icons, Hungarian labels, big buttons. The physical switches
          don&apos;t disappear — if someone doesn&apos;t want an app, the traditional way works too. A
          smart home is a help, not an obstacle.
        </p>
      </>
    ),
  },
  {
    id: "biztonság",
    label: "Security 🔐",
    title: "Your home protects itself — and notifies you",
    intro: "Motion sensors, door sensors, cameras — all in one system, with smart logic. It doesn't raise false alarms, but if needed, it speaks up immediately.",
    features: [
      "Motion sensors at the doors, notification if an unauthorised person enters",
      "Smart alarm that you arm — from your phone, anywhere",
      "Camera sends a photo to your phone on motion",
      "A signal if no movement is detected for a long time (e.g. for elderly parents)",
      "Simulated presence: random light switching while you're away",
    ],
    modalContent: (
      <>
        <p>
          Security doesn&apos;t mean getting an alarm every minute. A well-configured smart home knows
          the difference: a pet&apos;s movement is different from an intruder&apos;s. The automations filter
          genuine alarms with smart logic.
        </p>
        <p>
          On top of that, the system actively protects your home while you&apos;re away: it switches
          the lights on and off at random, as if you were home. No need to hire an expensive
          security company — the system watches itself, and you can see what&apos;s happening from
          anywhere.
        </p>
      </>
    ),
  },
];

const labels = {
  hu: {
    label: "Mit kapsz",
    h2: "Amire valóban szükséged van",
    lead: "Nem kütyügyűjtemény — egy láthatatlan háttérrendszer, ami rád dolgozik.",
    details: "Részletek →",
  },
  en: {
    label: "What you get",
    h2: "What you actually need",
    lead: "Not a pile of gadgets — an invisible background system that works for you.",
    details: "Details →",
  },
};

export default function WhatHAGivesYou() {
  const { lang } = useLanguage();
  const tabs = lang === "en" ? tabsEn : tabsHu;
  const t = labels[lang];
  const [activeTab, setActiveTab] = useState("nyugalom");
  const [openModal, setOpenModal] = useState(false);

  const current = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="mit-ad" className="container-custom py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-label mb-4">{t.label}</div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-cream tracking-tight leading-[1.25] mb-3 pb-1 font-manrope">
          {t.h2}
        </h2>
        <p className="font-lora italic text-cream-muted text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
          {t.lead}
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs font-bold tracking-[0.06em] uppercase px-4 py-2 rounded-lg transition-all font-syne ${
                activeTab === tab.id
                  ? "bg-amber-dim border border-amber-border text-amber-accent"
                  : "bg-dark-card border border-card-border text-cream-muted hover:text-cream hover:border-[rgba(255,255,255,0.12)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-dark-card border border-card-border rounded-2xl p-6 md:p-8 cursor-pointer hover:border-amber-border transition-colors group"
            onClick={() => setOpenModal(true)}
          >
            <h3 className="text-xl md:text-2xl font-extrabold text-cream mb-3 font-manrope group-hover:text-amber-accent transition-colors">
              {current.title}
            </h3>
            <p className="font-lora italic text-cream-muted text-base md:text-lg leading-relaxed mb-6">
              {current.intro}
            </p>
            <ul className="space-y-3 mb-6">
              {current.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-amber-accent text-[11px] font-syne font-bold mt-1 flex-shrink-0">→</span>
                  <span className="text-cream-muted font-lora text-base leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
            <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-amber-accent font-syne">
              {t.details}
            </span>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <SectionModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        title={current.title}
      >
        {current.modalContent}
      </SectionModal>
    </section>
  );
}
