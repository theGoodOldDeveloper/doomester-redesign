"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionModal from "./SectionModal";
import { useLanguage } from "@/lib/LanguageContext";

interface Card {
  icon: string;
  title: string;
  bullets: string[];
  modalTitle: string;
  modalContent: React.ReactNode;
}

const cardsHu: Card[] = [
  {
    icon: "📱",
    title: "5 app helyett 1 — végre.",
    bullets: [
      "Okosizzó, klíma, kapu, kamera — mind külön appban él a telefonodon",
      "Ha elmegy a net, az összes gyári \"okos\" cucc azonnal ostobává válik",
      "A DOOMester rendszer mindet egyetlen felületre hozza — internettel és anélkül is",
    ],
    modalTitle: "5 app helyett 1 — végre.",
    modalContent: (
      <>
        <p>
          Emlékszel a régi videózós napokra? VHS, DVD, műholdvevő, HI-FI torony — 5 távirányító
          a dohányzóasztalon. Az okosotthon-ipar ezt a fejlődést hozta el: izzó app, klíma app,
          kapu app, kamera app, locsoló app... és ha épp nem tölt a telefon, az ember áll és bámul.
        </p>
        <p>
          A DOOMester rendszer ezt az ipart söpri le az asztalról. Egyetlen alkalmazás, ahol az
          összes eszközöd egymással is kommunikál — és ami a legfontosabb: teljesen önállóan
          működik az internet kiesése esetén is. A villany kapcsol, a kapu nyit, az automatizálások
          futnak. Mert a rendszer nem valahol egy felhőben lakik, hanem a te otthonodban, egy kis dobozban.
        </p>
      </>
    ),
  },
  {
    icon: "🤝",
    title: "Én elvégzek mindent — Te csak élvezed",
    bullets: [
      "Tervezés, telepítés, beállítás, automatizálások — az én feladatom, nem a tiéd",
      "Egy letisztult felületet kapsz, amit a párod is örömmel használ (tesztelve! 😄)",
      "Utána sem hagylak magadra: távolról figyelem, ha valami nem stimmel, jelzem",
    ],
    modalTitle: "Én elvégzek mindent — Te csak élvezed",
    modalContent: (
      <>
        <p>
          A DOOMester nem egy csináld-magad készlet. Tudom, hogy az okosotthon fogalma sokakban
          azt a képet kelti, hogy hónapokig kell YouTube-videókat nézni, és minden második hétvégén
          valami nem működik. Ez a fordítottja annak, amit én kínálok.
        </p>
        <p>
          A folyamat egyszerű: felmérjük az igényeidet, megtervezzük a rendszert, én beüzemelem
          — a rendszer méretétől függően néhány nap alatt — te pedig másnap reggel arra ébredsz,
          hogy a fűtés már kellemes meleg, mire a fürdőszobába érsz. Onnantól én figyelem a rendszert
          távolról, és ha valami elromlik vagy bővíteni szeretnéd, szólok. Referencia otthon is van:
          nálam minden eszköz élesben fut, nem dobozból mutatom meg, hanem saját bőrömön tapasztalva ajánlom.
        </p>
      </>
    ),
  },
  {
    icon: "🔒",
    title: "Az adataid itthon maradnak",
    bullets: [
      "Az Amazon Alexa, Google Home minden szokásodat feltölti a saját szervereikre",
      "A DOOMester rendszer a te otthonodban fut — senki nem elemez, senki nem figyel",
      "Nincs felhő amitől függsz, nincs gyártó aki lekapcsolhatja az eszközödet",
    ],
    modalTitle: "Az adataid itthon maradnak",
    modalContent: (
      <>
        <p>
          Gondoltál már bele, hogy az Alexa vagy a Google Home pontosan tudja mikor kelsz fel,
          mikor mész el otthonról, mikor fekszel le, hány fokra állítod be a klímát, és mit mondasz
          a hangszóróba? Ez az adat nem enyészik el — feldolgozzák, elemzik, és felhasználják.
        </p>
        <p>
          A Home Assistant rendszer ezzel szemben helyi rendszer: minden adat, minden parancs,
          minden automatizálás a saját gépeden fut. Nem függ senki más szerverétől, nem szűnik
          meg ha a gyártó csődbe megy, és nem lesz drágább mert bevezet egy új előfizetési modellt.
          A rendszer a tied — örökre.
        </p>
      </>
    ),
  },
];

const cardsEn: Card[] = [
  {
    icon: "📱",
    title: "5 apps replaced by 1 — finally.",
    bullets: [
      "Smart bulbs, A/C, gate, camera — each lives in its own app on your phone",
      "When the internet goes down, all the factory “smart” gadgets instantly turn dumb",
      "The DOOMester system brings everything into one interface — with or without internet",
    ],
    modalTitle: "5 apps replaced by 1 — finally.",
    modalContent: (
      <>
        <p>
          Remember the old home-video days? VHS, DVD, satellite receiver, hi-fi tower — 5 remote
          controls on the coffee table. The smart home industry brought us the same evolution: a
          bulb app, an A/C app, a gate app, a camera app, a sprinkler app... and if your phone
          happens to be out of charge, you just stand there staring.
        </p>
        <p>
          The DOOMester system sweeps that industry off the table. One single application where
          all your devices talk to each other too — and most importantly, it works completely on
          its own even when the internet goes down. The lights switch, the gate opens, the
          automations run. Because the system doesn&apos;t live somewhere in a cloud, but in your own
          home, in a small box.
        </p>
      </>
    ),
  },
  {
    icon: "🤝",
    title: "I do everything — you just enjoy it",
    bullets: [
      "Planning, installation, setup, automations — my job, not yours",
      "You get a clean interface your partner will happily use too (tested! 😄)",
      "I don't leave you alone afterwards either: I monitor remotely and let you know if something's off",
    ],
    modalTitle: "I do everything — you just enjoy it",
    modalContent: (
      <>
        <p>
          DOOMester is not a do-it-yourself kit. I know that the idea of a smart home makes many
          people picture months of watching YouTube videos and something breaking every other
          weekend. This is the opposite of what I offer.
        </p>
        <p>
          The process is simple: we assess your needs, we design the system, I commission it —
          within a few days, depending on its size — and the next morning you wake up to the
          heating already pleasantly warm by the time you reach the bathroom. From then on I
          monitor the system remotely, and if something breaks or you want to expand it, I&apos;ll let
          you know. There&apos;s a reference home too: every device runs live at mine — I don&apos;t show it
          to you out of a box, I recommend it from my own experience.
        </p>
      </>
    ),
  },
  {
    icon: "🔒",
    title: "Your data stays at home",
    bullets: [
      "Amazon Alexa and Google Home upload your every habit to their own servers",
      "The DOOMester system runs in your home — nobody analyses you, nobody watches",
      "No cloud to depend on, no manufacturer who can switch off your device",
    ],
    modalTitle: "Your data stays at home",
    modalContent: (
      <>
        <p>
          Have you ever considered that Alexa or Google Home knows exactly when you get up, when
          you leave home, when you go to bed, what temperature you set the A/C to, and what you
          say into the speaker? That data doesn&apos;t vanish — it&apos;s processed, analysed and used.
        </p>
        <p>
          The Home Assistant system, by contrast, is local: all data, every command, every
          automation runs on your own machine. It doesn&apos;t depend on anyone else&apos;s server, doesn&apos;t
          disappear if the manufacturer goes bankrupt, and doesn&apos;t get more expensive because
          of a new subscription model. The system is yours — forever.
        </p>
      </>
    ),
  },
];

const labels = {
  hu: {
    label: "Miért kell ez neked",
    h2: "Az okosotthon ígéret eddig nem teljesült",
    lead: "5 app, 5 távirányító, és ha lefagy az internet — semmi sem működik. A DOOMester rendszer ezeket söpri le az asztalról.",
    details: "Részletek →",
  },
  en: {
    label: "Why you need this",
    h2: "So far, the smart home promise hasn't been delivered",
    lead: "5 apps, 5 remote controls, and when the internet drops — nothing works. The DOOMester system sweeps all of that off the table.",
    details: "Details →",
  },
};

export default function WhyDoYouNeedThis() {
  const { lang } = useLanguage();
  const cards = lang === "en" ? cardsEn : cardsHu;
  const t = labels[lang];
  const [openModal, setOpenModal] = useState<number | null>(null);

  return (
    <section id="miert" className="container-custom py-12 md:py-16">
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
        <p className="font-lora italic text-cream-muted text-base md:text-lg leading-relaxed mb-10 max-w-2xl">
          {t.lead}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-dark-card border border-card-border rounded-2xl p-6 flex flex-col cursor-pointer hover:border-amber-border transition-colors group"
              onClick={() => setOpenModal(i)}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-dim border border-amber-border flex items-center justify-center text-xl mb-4 flex-shrink-0">
                {card.icon}
              </div>
              <h3 className="text-[15px] font-extrabold text-cream mb-3 font-manrope leading-snug group-hover:text-amber-accent transition-colors">
                {card.title}
              </h3>
              <ul className="space-y-2 flex-1 mb-4">
                {card.bullets.map((b, j) => (
                  <li key={j} className="text-sm text-cream-muted font-lora leading-relaxed pl-4 relative">
                    <span className="absolute left-0 top-1 text-amber-accent text-[10px] font-syne">→</span>
                    {b}
                  </li>
                ))}
              </ul>
              <span className="text-[11px] text-amber-accent font-bold tracking-[0.08em] uppercase font-syne">
                {t.details}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {openModal !== null && (
        <SectionModal
          isOpen={true}
          onClose={() => setOpenModal(null)}
          title={cards[openModal].modalTitle}
        >
          {cards[openModal].modalContent}
        </SectionModal>
      )}
    </section>
  );
}
