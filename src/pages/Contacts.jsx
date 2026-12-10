import { RESTAURANT_INFO } from "../lib/constants";
import { Phone, Clock, MapPin, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export function Contacts() {
  return (
    <main className="pt-20 md:pt-32 pb-24 min-h-screen bg-tasca-black">
      <div className="max-w-lg mx-auto px-4 sm:px-6 mt-16 md:mt-0">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Como nos Contactar
          </h1>
          <p className="text-tasca-beige">
            Estamos a sua disposicao para qualquer duvida ou reserva.
          </p>
        </div>

        <div className="space-y-4">
          
          {/* Botao Principal - Ligar */}
          <a 
            href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
            className="flex items-center justify-between w-full bg-tasca-card border border-tasca-border text-white p-6 rounded-xl shadow-lg hover:border-tasca-gold transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="bg-tasca-gold/10 p-3 rounded-full">
                <Phone size={24} className="text-tasca-gold" />
              </div>
              <div className="text-left">
                <p className="text-sm text-tasca-beige">Ligar Agora</p>
                <p className="text-xl font-bold text-tasca-gold">{RESTAURANT_INFO.phone}</p>
              </div>
            </div>
          </a>

          {/* Botao Reservar */}
          <Link 
            to="/reservas"
            className="flex items-center justify-between w-full bg-tasca-gold text-tasca-black p-6 rounded-xl shadow-lg hover:bg-tasca-goldhover transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="bg-tasca-black/10 p-3 rounded-full">
                <Calendar size={24} className="text-tasca-black" />
              </div>
              <div className="text-left">
                <p className="text-sm opacity-80 font-medium">Faca a sua</p>
                <p className="text-xl font-bold">Reserva Online</p>
              </div>
            </div>
          </Link>

          {/* Horario */}
          <div className="bg-tasca-card border border-tasca-border p-6 rounded-xl shadow-lg mt-8">
            <div className="flex items-center gap-3 mb-4">
              <Clock size={20} className="text-tasca-gold" />
              <h3 className="font-bold text-lg font-serif text-white">Horario de Funcionamento</h3>
            </div>
            <ul className="space-y-3">
              {RESTAURANT_INFO.hours.map((line, idx) => (
                <li key={idx} className="flex flex-col sm:flex-row sm:justify-between text-tasca-beige text-sm border-b border-tasca-border/50 pb-2 last:border-0 last:pb-0">
                  <span className="font-medium text-white">{line.split(':')[0]}</span>
                  <span>{line.substring(line.indexOf(':') + 1).trim()}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Localizacao */}
          <div className="bg-tasca-card border border-tasca-border p-6 rounded-xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={20} className="text-tasca-gold" />
              <h3 className="font-bold text-lg font-serif text-white">Localizacao</h3>
            </div>
            <p className="text-tasca-beige text-sm mb-4">{RESTAURANT_INFO.address}</p>
            <div className="h-40 bg-tasca-darkgray rounded-lg flex items-center justify-center border border-tasca-border border-dashed">
              <span className="text-tasca-beige/50 text-sm text-center px-4">Mapa interactivo em breve</span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}