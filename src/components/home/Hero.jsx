import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(10,10,10,0.6), rgba(10,10,10,0.95)), url('https://images.unsplash.com/photo-1544025162-811114215b0b?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mt-16 md:mt-20">
        
        {/* Logotipo em Circulo com text-hide para falhas de carregamento */}
        <div className="w-[210px] h-[210px] md:w-[260px] md:h-[260px] bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl border-4 border-tasca-black/10 overflow-hidden">
          <img 
            src="/images/file_00000000725c8211bd2c5420b2c3e29a.png" 
            alt="" 
            className="w-[80%] h-[80%] object-contain text-transparent"
            style={{ color: 'transparent' }}
          />
        </div>

        <span className="inline-flex items-center gap-2 text-tasca-gold text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-6 bg-tasca-gold/10 px-4 py-2 rounded-full border border-tasca-gold/20">
          A Nossa Tasca
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6">
          O Sabor que <br/> Nao se Esquece.
        </h1>
        <p className="text-base md:text-xl text-tasca-beige mb-10 max-w-2xl mx-auto leading-relaxed">
          Descubra os sabores autenticos de Portugal num ambiente acolhedor e elegante. Pratos preparados com tradicao e paixao.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <Link 
            to="/menu" 
            className="w-full sm:w-auto px-8 py-4 bg-tasca-gold text-tasca-black font-bold rounded-full hover:bg-tasca-goldhover transition-colors duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(207,168,110,0.3)]"
          >
            Explorar Menu <ChevronRight size={20} />
          </Link>
          <Link 
            to="/reservas" 
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-tasca-gold text-tasca-gold font-bold rounded-full hover:bg-tasca-gold hover:text-tasca-black transition-colors duration-300"
          >
            Reservar Mesa
          </Link>
        </div>
      </div>
    </div>
  );
}