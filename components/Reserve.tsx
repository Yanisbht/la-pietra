"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reserve" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
          alt="Restaurant ambiance"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-stone-950/85" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-4 font-body">
            Réservation
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
            Réserver une table
          </h2>
          <p className="text-white/40 text-sm mb-12 font-body">
            Du mardi au dimanche · 12h–14h &amp; 19h–22h30
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            className="bg-white/5 border border-white/10 p-10 text-center"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p className="font-display text-2xl text-white italic mb-2">Merci !</p>
            <p className="text-white/50 text-sm font-body">
              Votre demande a été reçue. Nous vous confirmons votre réservation par email dans les plus brefs délais.
            </p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <input
              type="text"
              placeholder="Prénom & Nom"
              required
              className="col-span-2 bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm px-4 py-3.5 outline-none focus:border-amber-400/50 transition-colors font-body"
            />
            <input
              type="email"
              placeholder="Email"
              required
              className="bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm px-4 py-3.5 outline-none focus:border-amber-400/50 transition-colors font-body"
            />
            <input
              type="tel"
              placeholder="Téléphone"
              className="bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm px-4 py-3.5 outline-none focus:border-amber-400/50 transition-colors font-body"
            />
            <input
              type="date"
              required
              className="bg-white/5 border border-white/10 text-white/70 text-sm px-4 py-3.5 outline-none focus:border-amber-400/50 transition-colors font-body [color-scheme:dark]"
            />
            <select
              required
              defaultValue=""
              className="bg-white/5 border border-white/10 text-white/70 text-sm px-4 py-3.5 outline-none focus:border-amber-400/50 transition-colors font-body"
            >
              <option value="" disabled className="bg-stone-900">Nombre de personnes</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n} className="bg-stone-900">{n} personne{n > 1 ? "s" : ""}</option>
              ))}
              <option value="9+" className="bg-stone-900">9 personnes ou plus</option>
            </select>
            <textarea
              placeholder="Message ou demande particulière (optionnel)"
              rows={3}
              className="col-span-2 bg-white/5 border border-white/10 text-white placeholder:text-white/25 text-sm px-4 py-3.5 outline-none focus:border-amber-400/50 transition-colors resize-none font-body"
            />
            <button
              type="submit"
              className="col-span-2 bg-amber-500 hover:bg-amber-400 text-white text-xs tracking-[0.2em] uppercase py-4 transition-all duration-300 hover:scale-[1.01] active:scale-100 font-body"
            >
              Envoyer la demande
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}