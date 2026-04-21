"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sophie M.",
    date: "Mars 2024",
    rating: 5,
    text: "La meilleure pizza que j'aie mangée en dehors de Naples. La pâte est aérée, légèrement brûlée aux bords — exactement comme il faut. Le service est aux petits soins.",
    avatar: "SM",
  },
  {
    name: "Thomas R.",
    date: "Février 2024",
    rating: 5,
    text: "Ambiance chaleureuse et authentique, service impeccable. La Diavola est un feu d'artifice. On y revient chaque semaine depuis l'ouverture.",
    avatar: "TR",
  },
  {
    name: "Camille B.",
    date: "Janvier 2024",
    rating: 5,
    text: "Les produits sont d'une fraîcheur remarquable, on sent la qualité à chaque bouchée. La burrata signature est à tomber. Un vrai coup de cœur.",
    avatar: "CB",
  },
  {
    name: "Antoine L.",
    date: "Décembre 2023",
    rating: 5,
    text: "La pizza au tartufo bianco est simplement divine. Le rapport qualité-prix est excellent pour des ingrédients aussi nobles. Je recommande vivement.",
    avatar: "AL",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 px-6 bg-cream-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="text-amber-500 text-xs tracking-[0.3em] uppercase mb-3 font-body">Avis clients</p>
            <h2 className="font-display text-4xl md:text-5xl text-stone-900 leading-tight">
              Ce qu&apos;ils en disent
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-4xl text-stone-900">4.9</span>
                <span className="text-stone-400 text-sm font-body">/5</span>
              </div>
              <Stars count={5} />
              <p className="text-stone-400 text-xs mt-1 font-body">Basé sur 247 avis Google</p>
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              className="bg-white border border-stone-100 p-6 flex flex-col gap-4 hover:border-amber-200 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Stars count={review.rating} />
              <p className="text-stone-500 text-xs leading-[1.85] italic flex-1 font-body">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-stone-50">
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center">
                  <span className="text-amber-600 text-[10px] font-medium font-body">{review.avatar}</span>
                </div>
                <div>
                  <p className="text-stone-800 text-xs font-medium font-body">{review.name}</p>
                  <p className="text-stone-300 text-[10px] font-body">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}