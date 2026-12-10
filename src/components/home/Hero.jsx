import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1544025162-811114215b0b?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <span className="text-tasca-warm text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-4 block">
          Bem-vindo a A Nossa Tasca
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-tasca-white leading-tight mb-6">
          O verdadeiro sabor da <br className="hidden md:block" /> gastronomia portuguesa
        </h1>
        <p className="text-lg md:text-xl text-tasca-beige mb-10 max-w-2xl mx-auto leading-relaxed">
          Descubra os sabores autenticos de Portugal num ambiente acolhedor e elegante. Pratos preparados com tradicao e paixao.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/menu" 
            className="w-full sm:w-auto px-8 py-4 bg-tasca-warm text-tasca-black font-bold rounded-full hover:bg-tasca-darkbeige transition-colors duration-300 flex items-center justify-center gap-2"
          >
            Explorar Menu <ChevronRight size={20} />
          </Link>
          <Link 
            to="/reservas" 
            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-tasca-white text-tasca-white font-bold rounded-full hover:bg-tasca-white hover:text-tasca-black transition-colors duration-300"
          >
            Reservar Mesa
          </Link>
        </div>
      </div>
    </div>
  );
}