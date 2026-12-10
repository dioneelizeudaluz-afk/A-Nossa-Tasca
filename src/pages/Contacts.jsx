import { SectionTitle } from "../components/ui/SectionTitle";
import { RESTAURANT_INFO } from "../lib/constants";
import { MapPin, Phone, Clock, Mail, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export function Contacts() {
  return (
    <main className="pt-32 pb-24 min-h-screen bg-tasca-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Contactos e Localizacao" 
          subtitle="Estamos aqui para o receber. Contacte-nos ou visite-nos." 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Info */}
          <div className="space-y-8">
            <div className="bg-tasca-black text-tasca-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-serif font-bold mb-6 text-tasca-warm">Informacoes</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-tasca-warm/20 p-3 rounded-full shrink-0">
                    <MapPin size={24} className="text-tasca-warm" />
                  </div>
                  <div>
                    <h4 className="font-medium text-tasca-beige mb-1">Localizacao</h4>
                    <p className="text-tasca-white/80">{RESTAURANT_INFO.address}</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="bg-tasca-warm/20 p-3 rounded-full shrink-0">
                    <Phone size={24} className="text-tasca-warm" />
                  </div>
                  <div>
                    <h4 className="font-medium text-tasca-beige mb-1">Telefone</h4>
                    <a href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`} className="text-tasca-white/80 hover:text-tasca-warm transition">
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="bg-tasca-warm/20 p-3 rounded-full shrink-0">
                    <Mail size={24} className="text-tasca-warm" />
                  </div>
                  <div>
                    <h4 className="font-medium text-tasca-beige mb-1">Email</h4>
                    <a href={`mailto:${RESTAURANT_INFO.email}`} className="text-tasca-white/80 hover:text-tasca-warm transition">
                      {RESTAURANT_INFO.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-8 pt-8 border-t border-tasca-darkbeige/20">
                <Link 
                  to="/reservas" 
                  className="w-full bg-tasca-warm text-tasca-black px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-tasca-darkbeige transition-colors"
                >
                  <Calendar size={20} /> Fazer Reserva
                </Link>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-serif font-bold mb-6 text-tasca-black flex items-center gap-2">
                <Clock size={20} className="text-tasca-warm" /> Horario de Funcionamento
              </h3>
              <ul className="space-y-3">
                {RESTAURANT_INFO.hours.map((line, idx) => (
                  <li key={idx} className="flex justify-between text-gray-700 border-b border-gray-100 pb-2 last:border-0">
                    <span>{line.split(':')[0]}</span>
                    <span className="font-medium">{line.split(':')[1]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mapa */}
          <div className="h-[400px] lg:h-auto rounded-xl overflow-hidden shadow-lg border border-gray-200 relative bg-gray-100 flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin size={48} className="text-tasca-warm mx-auto mb-4 opacity-50" />
              <p className="text-gray-500 max-w-xs mx-auto">
                Mapa interativo sera carregado aqui brevemente.<br/>
                Por favor, contacte-nos para indicacoes de como chegar.
              </p>
            </div>
            {/* Placeholder para iframe de mapa real */}
            {/* <iframe src="https://www.google.com/maps/embed?pb=..." width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy"></iframe> */}
          </div>

        </div>
      </div>
    </main>
  );
}