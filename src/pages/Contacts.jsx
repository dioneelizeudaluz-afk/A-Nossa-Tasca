import { RESTAURANT_INFO } from "../lib/constants";
import { Phone, Clock, MapPin, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export function Contacts() {
  return (
    <main className="pt-24 md:pt-32 pb-24 min-h-screen bg-tasca-white">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-tasca-black mb-4">
            Como nos Contactar
          </h1>
          <p className="text-gray-600">
            Estamos a sua disposicao para qualquer duvida ou reserva.
          </p>
        </div>

        <div className="space-y-4">
          
          {/* Botao Principal - Ligar */}
          <a 
            href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
            className="flex items-center justify-between w-full bg-tasca-black text-tasca-white p-6 rounded-xl shadow-md hover:bg-tasca-black/90 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="bg-tasca-warm/20 p-3 rounded-full">
                <Phone size={24} className="text-tasca-warm" />
              </div>
              <div className="text-left">
                <p className="text-sm text-tasca-beige">Ligar Agora</p>
                <p className="text-xl font-bold">{RESTAURANT_INFO.phone}</p>
              </div>
            </div>
          </a>

          {/* Botao Reservar */}
          <Link 
            to="/reservas"
            className="flex items-center justify-between w-full bg-tasca-warm text-tasca-black p-6 rounded-xl shadow-md hover:bg-tasca-darkbeige transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="bg-tasca-black/10 p-3 rounded-full">
                <Calendar size={24} className="text-tasca-black" />
              </div>
              <div className="text-left">
                <p className="text-sm opacity-80">Faca a sua</p>
                <p className="text-xl font-bold">Reserva Online</p>
              </div>
            </div>
          </Link>

          {/* Horario */}
          <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm mt-8">
            <div className="flex items-center gap-3 mb-4">
              <Clock size={20} className="text-tasca-warm" />
              <h3 className="font-bold text-lg font-serif">Horario de Funcionamento</h3>
            </div>
            <ul className="space-y-3">
              {RESTAURANT_INFO.hours.map((line, idx) => (
                <li key={idx} className="flex flex-col sm:flex-row sm:justify-between text-gray-600 text-sm border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                  <span className="font-medium text-tasca-black">{line.split(':')[0]}</span>
                  <span>{line.substring(line.indexOf(':') + 1).trim()}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Localizacao */}
          <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={20} className="text-tasca-warm" />
              <h3 className="font-bold text-lg font-serif">Localizacao</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">{RESTAURANT_INFO.address}</p>
            <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200 border-dashed">
              <span className="text-gray-400 text-sm text-center px-4">Mapa interactivo em breve</span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}