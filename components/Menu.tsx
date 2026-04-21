"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

type MenuData = {
  [key: string]: MenuItem[];
};

const menuData: MenuData = {
  Classiques: [
    { name: "Margherita", description: "Tomate San Marzano, fior di latte, basilic frais", price: "13€" },
    { name: "Napolitaine", description: "Tomate, anchois de Sicile, câpres, olives, origan", price: "14€" },
    { name: "Diavola", description: "Tomate, mozzarella, salami piccante, piment calabrais", price: "15€" },
    { name: "Prosciutto", description: "Tomate, mozzarella, jambon de Parme 24 mois, roquette", price: "17€", tag: "Populaire" },
    { name: "Quattro Formaggi", description: "Mozzarella, gorgonzola dolce, parmesan, scamorza fumée", price: "16€" },
    { name: "Calzone", description: "Ricotta, jambon, champignons, mozzarella — plié au four", price: "15€" },
  ],
  Signatures: [
    { name: "Tartufo Bianco", description: "Crème de truffe blanche, fior di latte, jambon cru, parmesan", price: "22€", tag: "Chef" },
    { name: "Burrata & Tomate", description: "Sauce vierge, burrata entière posée à cru, basilic, fleur de sel", price: "19€" },
    { name: "Nduja Calabrese", description: "Saucisse épicée de Calabre, mozzarella, miel de châtaignier", price: "18€" },
    { name: "Pistacchio & Mortadella", description: "Crème de pistache de Bronte, mortadella IGP, fior di latte", price: "20€", tag: "Nouveau" },
    { name: "Bottarga", description: "Crème d'oursin, fior di latte, bottarga de mulet râpée, citron", price: "24€" },
    { name: "Fiorentina", description: "Épinards, crème fraîche, œuf entier cuit au four, noix de muscade", price: "17€" },
  ],
  Végétariennes: [
    { name: "Ortolana", description: "Légumes grillés de saison, mozzarella, pesto basilic maison", price: "15€" },
    { name: "Funghi Porcini", description: "Crème de cèpes, mozzarella, champignons frais, thym citron", price: "16€", tag: "Populaire" },
    { name: "Patate & Rosmarino", description: "Pommes de terre rôties, romarin, pecorino, huile d'olive", price: "13€" },
    { name: "Bufala DOP", description: "Tomate, mozzarella di bufala DOP, basilic, huile vierge extra", price: "18€" },
  ],
};

const tabs = Object.keys(menuData);

export default function Menu() {
  const [active, setActive] = useState("Classiques");

  return (
    <section id="menu" className="bg-stone-900 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <motion.p
              className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-3 font-body"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              La carte
            </motion.p>
            <motion.h2
              className="font-display text-4xl md:text-5xl text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Nos pizzas
            </motion.h2>
          </div>
          <p className="text-white/30 text-xs leading-relaxed max-w-xs font-body">
            Toutes nos pizzas sont préparées à la commande et cuites en 90 secondes dans notre four à bois à 450°C.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-12 border-b border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`relative pb-4 px-5 text-xs tracking-[0.12em] uppercase transition-colors duration-200 font-body ${
                active === tab ? "text-white" : "text-white/30 hover:text-white/60"
              }`}
            >
              {tab}
              {active === tab && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400"
                  layoutId="tab-indicator"
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid md:grid-cols-2 gap-x-12 gap-y-0"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {menuData[active].map((item, i) => (
              <motion.div
                key={item.name}
                className="flex items-start justify-between py-5 border-b border-white/8 group"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="flex-1 pr-6">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-white text-sm font-medium tracking-wide group-hover:text-amber-400 transition-colors font-body">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="bg-amber-500/20 text-amber-400 text-[10px] tracking-[0.1em] uppercase px-2 py-0.5">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-white/35 text-xs leading-relaxed font-body">{item.description}</p>
                </div>
                <span className="font-display text-amber-400 text-base shrink-0 pt-0.5">
                  {item.price}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <p className="text-white/20 text-xs mt-8 tracking-wide font-body">
          Tous nos prix sont TTC · Supplément pâte sans gluten +2€ sur demande
        </p>
      </div>
    </section>
  );
}