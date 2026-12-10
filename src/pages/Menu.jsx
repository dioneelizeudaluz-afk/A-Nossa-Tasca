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
    <main className="pt-32 pb-24 min-h-screen bg-tasca-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="O Nosso Menu" 
          subtitle="Pratos preparados com os melhores ingredientes" 
        />

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory("Todos")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === "Todos"
                ? "bg-tasca-black text-tasca-warm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-tasca-black text-tasca-warm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lista de Pratos */}
        <div className="space-y-12">
          {(activeCategory === "Todos" ? CATEGORIES : [activeCategory]).map((category) => {
            const items = filteredMenu.filter(item => item.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <h3 className="text-2xl font-serif font-bold text-tasca-black mb-6 border-b border-tasca-warm/30 pb-2">
                  {category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center text-sm text-gray-500 italic">
          <p>Os precos serao adicionados em breve. Para informacoes sobre alergenios, consulte a nossa equipa.</p>
        </div>
      </div>
    </main>
  );
}