import { useState } from "react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { MenuCard } from "../components/ui/MenuCard";
import { menuData } from "../lib/menuData";
import { CATEGORIES } from "../lib/constants";

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredMenu = activeCategory === "Todos" 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  return (
    <main className="pt-20 md:pt-32 pb-24 min-h-screen bg-tasca-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-0">
        <SectionTitle 
          title="O Nosso Menu" 
          subtitle="Selecione os pratos para a sua reserva" 
          light
        />

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12 sticky top-16 md:top-20 bg-tasca-black/95 backdrop-blur-md py-4 z-30 border-b border-tasca-border/30">
          <button
            onClick={() => setActiveCategory("Todos")}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors border ${
              activeCategory === "Todos"
                ? "bg-tasca-gold text-tasca-black border-tasca-gold"
                : "bg-transparent text-tasca-beige border-tasca-border hover:border-tasca-gold"
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors border ${
                activeCategory === cat
                  ? "bg-tasca-gold text-tasca-black border-tasca-gold"
                  : "bg-transparent text-tasca-beige border-tasca-border hover:border-tasca-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lista de Pratos */}
        <div className="space-y-12 md:space-y-16">
          {(activeCategory === "Todos" ? CATEGORIES : [activeCategory]).map((category) => {
            const items = filteredMenu.filter(item => item.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <h3 className="text-2xl font-serif font-bold text-white mb-6 flex items-center gap-4">
                  <span className="text-tasca-gold">//</span> {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center text-xs md:text-sm text-tasca-beige/50">
          <p>Para informacoes sobre alergenios, consulte a nossa equipa. Precos em Meticais (MZN).</p>
        </div>
      </div>
    </main>
  );
}