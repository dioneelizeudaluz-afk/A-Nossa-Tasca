import { Hero } from "../components/home/Hero";
import { AboutSection } from "../components/home/AboutSection";
import { PopularDishes } from "../components/home/PopularDishes";

export function Home() {
  return (
    <main className="bg-tasca-black">
      <Hero />
      <AboutSection />
      <PopularDishes />
    </main>
  );
}