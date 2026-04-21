import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Pietra — Pizzeria Artisanale",
  description:
    "Pizzeria artisanale au feu de bois. Pâte fermentée 48h, produits italiens sélectionnés, ambiance chaleureuse.",
  keywords: ["pizzeria", "pizza artisanale", "four à bois", "restaurant italien"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}