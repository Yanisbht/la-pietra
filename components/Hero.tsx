"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[680px] overflow-hidden flex items-center justify-center">
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1800&q=85"
          alt="Pizza artisanale sortant du four à bois"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Layered overlays for atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/40 to-stone-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/40 via-transparent to-transparent" />
      </motion.div>

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{ opacity }}
      >
        {/* Eyebrow */}
        <motion.p
          className="text-amber-400 text-xs tracking-[0.35em] uppercase mb-6 font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Pizzeria artisanale · Four à bois
        </motion.p>

        {/* Main heading */}
        <motion.h1
          className="font-display text-white leading-[1.05] mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block text-5xl md:text-7xl lg:text-8xl font-normal">
            La pizza comme
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl italic text-amber-400">
            en Italie
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          className="text-white/60 text-sm md:text-base max-w-lg mx-auto mb-10 leading-relaxed font-body"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Pâte fermentée 48h, tomates San Marzano, mozzarella fior di latte.
          Chaque pizza est un geste de passion.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <a
            href="#reserve"
            className="bg-amber-500 hover:bg-amber-400 text-white text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-100"
          >
            Réserver une table
          </a>
          <a
            href="#menu"
            className="border border-white/30 hover:border-white/60 text-white text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300 backdrop-blur-sm"
          >
            Voir la carte
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}