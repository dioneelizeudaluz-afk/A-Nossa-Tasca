import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { RESTAURANT_INFO } from "../../lib/constants";

export function TopBar() {
  const location = useLocation();

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Sobre Nos", path: "/sobre" },
    { name: "Galeria", path: "/galeria" },
    { name: "Reservas", path: "/reservas" },
  ];

  return (
    <nav className="hidden md:block fixed w-full z-50 bg-tasca-black/95 backdrop-blur-sm text-tasca-white transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold tracking-wider text-tasca-warm">
              A Nossa Tasca
            </Link>
          </div>
          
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
            <Link
              to="/menu"
              className={`${
                location.pathname === "/menu"
                  ? "text-tasca-warm border-b-2 border-tasca-warm"
                  : "text-tasca-beige hover:text-tasca-warm"
              } px-3 py-2 text-sm font-medium transition-colors duration-200`}
            >
              Menu
            </Link>
            <Link
              to="/contactos"
              className={`${
                location.pathname === "/contactos"
                  ? "text-tasca-warm border-b-2 border-tasca-warm"
                  : "text-tasca-beige hover:text-tasca-warm"
              } px-3 py-2 text-sm font-medium transition-colors duration-200`}
            >
              Contactos
            </Link>
            <a
              href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
              className="bg-tasca-warm text-tasca-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-tasca-darkbeige transition-colors flex items-center gap-2"
            >
              <Phone size={16} />
              Reservar
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}