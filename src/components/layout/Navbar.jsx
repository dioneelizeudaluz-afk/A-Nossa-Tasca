import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { RESTAURANT_INFO } from "../../lib/constants";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Sobre Nos", path: "/sobre" },
    { name: "Menu", path: "/menu" },
    { name: "Galeria", path: "/galeria" },
    { name: "Reservas", path: "/reservas" },
    { name: "Contactos", path: "/contactos" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-tasca-black/95 backdrop-blur-sm text-tasca-white transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold tracking-wider text-tasca-warm">
              A Nossa Tasca
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`${
                    location.pathname === link.path
                      ? "text-tasca-warm border-b-2 border-tasca-warm"
                      : "text-tasca-beige hover:text-tasca-warm"
                  } px-3 py-2 text-sm font-medium transition-colors duration-200`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
                className="bg-tasca-warm text-tasca-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-tasca-darkbeige transition-colors flex items-center gap-2"
              >
                <Phone size={16} />
                Reservar
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-tasca-beige hover:text-tasca-warm focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-tasca-black border-t border-tasca-darkbeige/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`${
                  location.pathname === link.path
                    ? "text-tasca-warm bg-tasca-white/10"
                    : "text-tasca-beige hover:text-tasca-warm hover:bg-tasca-white/5"
                } block px-3 py-3 rounded-md text-base font-medium`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
              className="mt-4 block text-center bg-tasca-warm text-tasca-black px-3 py-3 rounded-md text-base font-bold"
            >
              Ligar e Reservar
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}