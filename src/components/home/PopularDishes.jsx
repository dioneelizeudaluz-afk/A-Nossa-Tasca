import { Link } from "react-router-dom";
import { SectionTitle } from "../ui/SectionTitle";
import { galleryData } from "../../lib/menuData";

export function PopularDishes() {
  const popular = galleryData.slice(0, 4);

  return (
    <section className="py-24 bg-tasca-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          title="Os Nossos Favoritos" 
          subtitle="Uma selecao dos pratos mais apreciados pelos nossos clientes" 
          light 
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popular.map((dish) => (
            <div key={dish.id} className="group relative overflow-hidden rounded-lg aspect-[4/5]">
              <img 
                src={dish.image} 
                alt={dish.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-serif font-bold text-tasca-white">{dish.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/galeria" 
            className="inline-block px-8 py-3 border border-tasca-warm text-tasca-warm font-semibold rounded-full hover:bg-tasca-warm hover:text-tasca-black transition-colors duration-300"
          >
            Ver Galeria Completa
          </Link>
        </div>
      </div>
    </section>
  );
}