"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Story() {
  return (
    <section id="story" className="py-28 px-6 bg-cream-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Images collage */}
        <motion.div
          className="relative h-[520px]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Main image */}
          <div className="absolute inset-0 top-0 left-0 w-[80%] h-[75%] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=85"
              alt="Intérieur chaleureux de La Pietra"
              fill
              className="object-cover"
              sizes="400px"
            />
          </div>
          {/* Accent image */}
          <div className="absolute bottom-0 right-0 w-[55%] h-[48%] overflow-hidden border-4 border-cream-50">
            <Image
              src="https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&q=85"
              alt="Pizzaiolo au travail"
              fill
              className="object-cover"
              sizes="250px"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-amber-400/30" />
          <div className="absolute top-4 right-[15%] w-12 h-12 border border-amber-400/20" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-amber-500 text-xs tracking-[0.3em] uppercase mb-4 font-body">
            Notre histoire
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-stone-900 mb-8 leading-tight">
            Une passion<br />
            <em className="text-amber-500">transmise</em>
          </h2>
          <div className="space-y-5 text-stone-600 text-sm leading-[1.9] font-body">
            <p>
              La Pietra est née d&apos;un voyage en Campanie, d&apos;une nuit passée à
              regarder un pizzaiolo travailler sa pâte dans la chaleur d&apos;un four
              centenaire. Ce geste précis, cette odeur de levain et de bois brûlé —
              nous l&apos;avons ramené avec nous.
            </p>
            <p>
              Nous travaillons une pâte fermentée 48 heures minimum, des tomates
              San Marzano DOP et une mozzarella fior di latte livrée chaque matin
              directement de Campanie. Rien n&apos;est sacrifié à la rapidité.
            </p>
            <p>
              Notre four à bois, monté pierre par pierre, monte à 450°C. Une
              pizza cuit en 90 secondes. C&apos;est cette chaleur intense qui crée la
              cornicione aérée et légèrement brûlée — notre signature.
            </p>
          </div>

          {/* Signature */}
          <div className="mt-10 pt-8 border-t border-stone-200 flex items-center gap-4">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-cream-50 relative">
                <Image
                  src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=100&q=80"
                  alt="Marco"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-cream-50 relative">
                <Image
                  src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80"
                  alt="Lucie"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
            </div>
            <div>
              <p className="font-display text-lg italic text-stone-800">Marco & Lucie</p>
              <p className="text-xs text-stone-400 tracking-wide">Fondateurs de La Pietra</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}