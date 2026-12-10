import { Link } from "react-router-dom";
import { SectionTitle } from "../ui/SectionTitle";
import { galleryData } from "../../lib/menuData";

export function PopularDishes() {
  const popular = galleryData.slice(0, 4);

  return (
    <section className="py-20 md:py-32 bg-tasca-darkgray relative border-t border-tasca-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          title="Os Nossos Favoritos" 
          subtitle="Uma selecao dos pratos mais apreciados pelos nossos clientes" 
          light 
        />
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {popular.map((dish) => (
            <div key={dish.id} className="group relative overflow-hidden rounded-xl aspect-[4/5] border border-tasca-border">
              <img 
                src={dish.image} 
                alt={dish.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="text-base md:text-xl font-serif font-bold text-white">{dish.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 md:mt-12">
          <Link 
            to="/galeria" 
            className="inline-block px-8 py-3 border border-tasca-gold text-tasca-gold font-semibold rounded-full hover:bg-tasca-gold hover:text-tasca-black transition-colors duration-300 text-sm md:text-base"
          >
            Ver Galeria Completa
          </Link>
        </div>
      </div>
    </section>
  );
}