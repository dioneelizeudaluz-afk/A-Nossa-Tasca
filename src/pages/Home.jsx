import { Hero } from "../components/home/Hero";
import { AboutSection } from "../components/home/AboutSection";
import { PopularDishes } from "../components/home/PopularDishes";

export function Home() {
  return (
    <main className="bg-tasca-black pt-16 md:pt-0">
      <Hero />
      <AboutSection />
      <PopularDishes />
    </main>
  );
}