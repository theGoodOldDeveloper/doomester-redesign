"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/LanguageContext";

const content = {
  hu: {
    title: "Ingyenes 15 perces konzultáció foglalása",
    lead: "Foglalj időpontot egy ingyenes, 15 perces konzultációra! Együtt átbeszéljük az otthonod igényeit, és készítünk egy személyre szabott ajánlatot.",
    expect: "Mit várhatsz a konzultáció során?",
    items: [
      "Igényfelmérés és tanácsadás",
      "Személyre szabott ajánlat készítése",
      "Kérdések megválaszolása",
      "Nincs kötelezettség, csak baráti beszélgetés",
    ],
    name: "Név *",
    namePh: "Teljes neved",
    email: "Email cím *",
    emailPh: "email@pelda.hu",
    phone: "Telefonszám *",
    date: "Előnyben részesített dátum",
    time: "Előnyben részesített időpont",
    timePh: "Válassz időpontot",
    message: "Üzenet (opcionális)",
    messagePh: "Van valami konkrét kérdésed vagy igényed?",
    submit: "Időpont foglalása",
    or: "Vagy",
    back: "vissza a főoldalra",
  },
  en: {
    title: "Book a free 15-minute consultation",
    lead: "Book a time for a free, 15-minute consultation! Together we'll go through your home's needs and prepare a personalised offer.",
    expect: "What can you expect from the consultation?",
    items: [
      "Needs assessment and advice",
      "Preparing a personalised offer",
      "Answering your questions",
      "No obligation, just a friendly chat",
    ],
    name: "Name *",
    namePh: "Your full name",
    email: "Email address *",
    emailPh: "email@example.com",
    phone: "Phone number *",
    date: "Preferred date",
    time: "Preferred time",
    timePh: "Choose a time",
    message: "Message (optional)",
    messagePh: "Do you have a specific question or need?",
    submit: "Book a time",
    or: "Or",
    back: "back to the home page",
  },
};

export default function BookingPage() {
  const { lang } = useLanguage();
  const c = content[lang];

  return (
    <main className="min-h-screen">
      <Header />
      <section className="container-custom py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-medium"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
            {c.title}
          </h1>
          <p className="text-gray-700 mb-8 leading-relaxed">
            {c.lead}
          </p>
          
          <div className="bg-gradient-to-r from-primary-50 to-cyan-50 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              {c.expect}
            </h2>
            <ul className="space-y-2 text-gray-700">
              {c.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary-600 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                {c.name}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder={c.namePh}
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                {c.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder={c.emailPh}
              />
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                {c.phone}
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                placeholder="+36 30 123 4567"
              />
            </div>
            
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                {c.date}
              </label>
              <input
                type="date"
                id="date"
                name="date"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
            
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                {c.time}
              </label>
              <select
                id="time"
                name="time"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                <option value="">{c.timePh}</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="12:00">12:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                {c.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                placeholder={c.messagePh}
              />
            </div>
            
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-primary-600 to-cyan-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-medium hover:shadow-glow transition-all duration-300"
            >
              {c.submit}
            </motion.button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center">
              {c.or}{" "}
              <Link href="/" className="text-primary-600 hover:underline font-medium">
                {c.back}
              </Link>
            </p>
          </div>
        </motion.div>
      </section>
      <Footer />
    </main>
  );
}

