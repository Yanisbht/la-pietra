"use client";

import { motion } from "framer-motion";
import { Flame, Clock, Wheat, Heart } from "lucide-react";

const badges = [
  { icon: Wheat, label: "Pâte fermentée 48h" },
  { icon: Flame, label: "Four à bois 450°C" },
  { icon: Heart, label: "Produits italiens sélectionnés" },
  { icon: Clock, label: "Fait maison chaque jour" },
];

export default function Badges() {
  return (
    <section className="bg-stone-900 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/10">
        {badges.map((b, i) => (
          <motion.div
            key={b.label}
            className="flex items-center gap-3 px-6 py-3 first:pl-0 last:pr-0"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <b.icon size={16} className="text-amber-400 shrink-0" />
            <span className="text-white/60 text-xs tracking-wide">{b.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}