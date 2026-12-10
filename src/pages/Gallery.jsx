import { SectionTitle } from "../components/ui/SectionTitle";
import { galleryData } from "../lib/menuData";

export function Gallery() {
  return (
    <main className="pt-32 pb-24 min-h-screen bg-tasca-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Galeria de Pratos" 
          subtitle="Uma amostra visual das nossas especialidades" 
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
          {galleryData.map((dish) => (
            <div 
              key={dish.id} 
              className="group relative overflow-hidden rounded-lg shadow-sm"
            >
              <img 
                src={dish.image} 
                alt={dish.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white font-serif text-xl font-medium">{dish.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}