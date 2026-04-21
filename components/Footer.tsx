import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white">
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <h3 className="font-display text-2xl tracking-[0.15em] mb-4">La Pietra</h3>
          <p className="text-white/35 text-xs leading-[1.9] mb-6 font-body">
            Pizzeria artisanale au feu de bois.<br />
            Pâte fermentée 48h, produits italiens<br />
            sélectionnés, ambiance chaleureuse.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-amber-400/50 hover:text-amber-400 transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href="#"
              className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-amber-400/50 hover:text-amber-400 transition-colors duration-200"
              aria-label="Facebook"
            >
              <Facebook size={14} />
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-white/25 mb-5 font-body">Contact</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-white/50 hover:text-white/80 transition-colors">
              <MapPin size={14} className="shrink-0 mt-0.5 text-amber-400" />
              <span className="text-xs leading-relaxed font-body">12 rue des Artisans<br />52100 Saint-Dizier</span>
            </li>
            <li className="flex items-center gap-3 text-white/50 hover:text-white/80 transition-colors">
              <Phone size={14} className="shrink-0 text-amber-400" />
              <a href="tel:0325000000" className="text-xs font-body">03 25 00 00 00</a>
            </li>
            <li className="flex items-center gap-3 text-white/50 hover:text-white/80 transition-colors">
              <Mail size={14} className="shrink-0 text-amber-400" />
              <a href="mailto:contact@lapietra.fr" className="text-xs font-body">contact@lapietra.fr</a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-white/25 mb-5 font-body">Horaires</p>
          <div className="flex items-start gap-3 mb-4">
            <Clock size={14} className="shrink-0 mt-0.5 text-amber-400" />
            <ul className="space-y-2">
              {[
                { day: "Lundi", hours: "Fermé" },
                { day: "Mardi – Vendredi", hours: "12h–14h · 19h–22h30" },
                { day: "Samedi – Dimanche", hours: "12h–15h · 19h–23h" },
              ].map((item) => (
                <li key={item.day} className="flex justify-between gap-6 text-xs font-body">
                  <span className="text-white/30">{item.day}</span>
                  <span className={item.hours === "Fermé" ? "text-white/20" : "text-white/60"}>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-white/20 text-[11px] font-body">
          <span>© 2026 La Pietra · Tous droits réservés</span>
          <span>
            Site réalisé par{" "}
            <a href="#" className="text-amber-600/60 hover:text-amber-400 transition-colors">
              Yanis Buhot
            </a>{" "}
            · Développeur web freelance
          </span>
        </div>
      </div>
    </footer>
  );
}