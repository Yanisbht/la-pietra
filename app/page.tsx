import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Badges from "@/components/Badges";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Reserve from "@/components/Reserve";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Badges />
      <Story />
      <Menu />
      <Gallery />
      <Reviews />
      <Reserve />
      <Footer />
    </main>
  );
}