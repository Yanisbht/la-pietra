"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85",
    alt: "Pizza margherita sortant du four",
    className: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&q=85",
    alt: "Détail de la pâte à pizza",
    className: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=85",
    alt: "Four à bois allumé",
    className: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=500&q=85",
    alt: "Salle du restaurant chaleureuse",
    className: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&q=85",
    alt: "Ingrédients frais sur la pizza",
    className: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 px-6 bg-cream-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-amber-500 text-xs tracking-[0.3em] uppercase mb-3 font-body">Galerie</p>
          <h2 className="font-display text-4xl md:text-5xl text-stone-900">L&apos;atmosphère</h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[560px]">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              className={`relative overflow-hidden group ${photo.className}`}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={i === 0 ? "500px" : "250px"}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}