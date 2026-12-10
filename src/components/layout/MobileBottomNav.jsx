import { Link, useLocation } from "react-router-dom";
import { Home, Utensils, Phone, Calendar, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import logoImg from "../../assets/logo-tasca.png";

export function MobileBottomNav() {
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();

  const navItems = [
    { name: "Inicio", path: "/", icon: Home },
    { name: "Menu", path: "/menu", icon: Utensils },
    { name: "Reservas", path: "/reservas", icon: Calendar },
    { name: "Contactos", path: "/contactos", icon: Phone },
  ];

  return (
    <>
      {/* Mobile Header com Logo */}
      <div className="md:hidden fixed top-0 w-full z-50 bg-tasca-black/90 backdrop-blur-md border-b border-tasca-border h-16 flex items-center justify-center">
        <Link to="/">
          <img 
            src={logoImg} 
            alt="A Nossa Tasca Logo" 
            className="h-10 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-tasca-darkgray border-t border-tasca-border z-50 pb-safe">
        <div className="flex justify-between items-center h-16 px-2 relative">
          
          {/* Lado Esquerdo */}
          <div className="flex flex-1 justify-around">
            {navItems.slice(0, 2).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                    isActive ? "text-tasca-gold" : "text-tasca-beige/60"
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-[10px] font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Carrinho Central */}
          <div className="relative -top-5">
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-14 h-14 bg-tasca-gold rounded-full flex items-center justify-center text-tasca-black shadow-lg shadow-tasca-gold/20 border-4 border-tasca-darkgray"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-white text-tasca-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-tasca-gold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Lado Direito */}
          <div className="flex flex-1 justify-around">
            {navItems.slice(2).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                    isActive ? "text-tasca-gold" : "text-tasca-beige/60"
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-[10px] font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}