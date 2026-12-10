import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { RESTAURANT_INFO } from "../../lib/constants";

export function Footer() {
  return (
    <footer className="bg-tasca-black text-tasca-beige py-12 pb-24 md:pb-12 border-t border-tasca-darkbeige/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div>
            <h3 className="text-2xl font-serif text-tasca-warm mb-4">A Nossa Tasca</h3>
            <p className="text-sm text-tasca-beige/70 mb-6 leading-relaxed">
              O verdadeiro sabor da gastronomia portuguesa. Venha saborear os nossos pratos tradicionais preparados com paixao.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-medium text-tasca-white mb-4 uppercase tracking-wider">Contactos</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-tasca-warm shrink-0" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-tasca-warm shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`} className="hover:text-tasca-warm transition">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-tasca-warm shrink-0" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-tasca-warm transition">
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-tasca-white mb-4 uppercase tracking-wider">Horario</h4>
            <ul className="space-y-3 text-sm">
              {RESTAURANT_INFO.hours.map((line, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Clock size={20} className="text-tasca-warm shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-tasca-darkbeige/20 text-center text-sm text-tasca-beige/50">
          <p>&copy; {new Date().getFullYear()} A Nossa Tasca. Todos os direitos reservados.</p>
          <div className="mt-4 space-x-4 hidden md:block">
            <Link to="/reservas" className="hover:text-tasca-warm transition">Reservas</Link>
            <Link to="/menu" className="hover:text-tasca-warm transition">Menu</Link>
            <Link to="/contactos" className="hover:text-tasca-warm transition">Contactos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}