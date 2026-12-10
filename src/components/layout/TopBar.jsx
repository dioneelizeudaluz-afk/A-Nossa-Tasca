import { Link, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import logoImg from "../../assets/logo-tasca.png";

export function TopBar() {
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Sobre Nos", path: "/sobre" },
    { name: "Galeria", path: "/galeria" },
    { name: "Menu", path: "/menu" },
    { name: "Contactos", path: "/contactos" },
  ];

  return (
    <nav className="hidden md:block fixed w-full z-50 bg-tasca-black/90 backdrop-blur-md border-b border-tasca-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src={logoImg} 
                alt="A Nossa Tasca Logo" 
                className="h-12 w-auto object-contain"
              />
            </Link>
          </div>
          
          <div className="ml-10 flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`${
                  location.pathname === link.path
                    ? "text-tasca-gold"
                    : "text-tasca-beige hover:text-white"
                } px-3 py-2 text-sm font-medium transition-colors duration-200`}
              >
                {link.name}
              </Link>
            ))}
            
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-tasca-beige hover:text-tasca-gold transition-colors"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-tasca-gold text-tasca-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              to="/reservas"
              className="bg-tasca-gold text-tasca-black px-5 py-2.5 rounded-full text-sm font-bold hover:bg-tasca-goldhover transition-colors"
            >
              Reservar Mesa
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}