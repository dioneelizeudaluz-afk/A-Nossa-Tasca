import { useState } from "react";
import { menuData } from "../../lib/menuData";
import { RESTAURANT_INFO } from "../../lib/constants";
import { CheckCircle2, ChevronRight, Plus, Minus, Search } from "lucide-react";

export function ReservationForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });
  
  const [selectedItems, setSelectedItems] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemAdd = (itemId) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const handleItemRemove = (itemId) => {
    setSelectedItems(prev => {
      const newItems = { ...prev };
      if (newItems[itemId] > 1) {
        newItems[itemId] -= 1;
      } else {
        delete newItems[itemId];
      }
      return newItems;
    });
  };

  const getSelectedItemsDetails = () => {
    return Object.entries(selectedItems).map(([id, qty]) => {
      const item = menuData.find(i => i.id === id);
      return { ...item, qty };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.name || !formData.phone || !formData.date || !formData.time) {
        alert("Por favor, preencha os campos obrigatorios.");
        return;
      }
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const filteredMenuItems = menuData.filter(item => 
    item.category !== "Bebidas" && 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (submitted) {
    return (
      <div className="bg-white p-6 md:p-12 rounded-xl shadow-lg text-center border border-tasca-beige">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-tasca-black mb-4">Pedido Enviado</h2>
        <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">
          O seu pedido de reserva foi registado. <br className="hidden md:block"/>
          <strong>Nota:</strong> A reserva esta pendente de confirmacao. Entraremos em contacto via telefone.
        </p>
        <div className="bg-tasca-white p-4 md:p-6 rounded-lg text-left mb-8 border border-gray-100">
          <h3 className="font-bold text-tasca-black mb-4 uppercase tracking-wider text-xs md:text-sm">Resumo do Pedido</h3>
          <p className="text-sm text-gray-600 mb-1"><strong>Nome:</strong> {formData.name}</p>
          <p className="text-sm text-gray-600 mb-1"><strong>Data:</strong> {formData.date} as {formData.time}</p>
          <p className="text-sm text-gray-600 mb-4"><strong>Pessoas:</strong> {formData.guests}</p>
          {Object.keys(selectedItems).length > 0 && (
            <div className="border-t border-gray-200 pt-4 mt-4">
              <p className="text-sm font-bold text-tasca-black mb-2">Pratos Pre-selecionados:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                {getSelectedItemsDetails().map(item => (
                  <li key={item.id}>{item.qty}x {item.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Para confirmar mais rapidamente, ligue para:
        </p>
        <a 
          href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
          className="inline-flex items-center justify-center w-full px-6 py-3 bg-tasca-warm text-tasca-black font-bold rounded-full"
        >
          {RESTAURANT_INFO.phone}
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-tasca-beige overflow-hidden">
      <div className="bg-tasca-black text-tasca-white p-6">
        <h2 className="text-xl font-serif font-bold mb-2">Solicitar Reserva</h2>
        <p className="text-tasca-beige/80 text-xs uppercase tracking-wider">Passo {step} de 2 - {step === 1 ? "Detalhes" : "Pratos (Opcional)"}</p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 md:p-8">
        {step === 1 && (
          <div className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Nome Completo *</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all"
                  placeholder="O seu nome"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Telefone *</label>
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all"
                  placeholder="+258 84 000 0000"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Data *</label>
                <input 
                  type="date" 
                  name="date" 
                  value={formData.date} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Hora *</label>
                <input 
                  type="time" 
                  name="time" 
                  value={formData.time} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Pessoas *</label>
                <select 
                  name="guests" 
                  value={formData.guests} 
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all bg-white"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Pessoa' : 'Pessoas'}</option>
                  ))}
                  <option value="10+">Mais de 10</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 md:mb-2">Observacoes</label>
              <textarea 
                name="notes" 
                value={formData.notes} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all resize-none h-24"
                placeholder="Alergias, celebracao especial..."
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 md:space-y-6">
            <div className="bg-tasca-white p-3 md:p-4 rounded-lg border border-gray-200 text-xs md:text-sm text-gray-600 mb-4">
              Pode selecionar pratos para agilizar. A selecao sera confirmada pela equipa.
            </div>
            
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Procurar prato..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tasca-warm focus:border-tasca-warm outline-none transition-all"
              />
            </div>

            <div className="max-h-80 overflow-y-auto pr-2 space-y-2 md:space-y-3 border border-gray-100 rounded-lg p-2 md:p-4">
              {filteredMenuItems.length === 0 ? (
                <p className="text-center text-gray-500 py-4">Nenhum prato encontrado.</p>
              ) : (
                filteredMenuItems.map(item => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:border-tasca-warm/50 transition-colors gap-2">
                    <div>
                      <p className="font-medium text-tasca-black text-sm md:text-base">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-3 bg-tasca-white rounded-lg p-1 border border-gray-200 w-full sm:w-auto">
                      <button 
                        type="button"
                        onClick={() => handleItemRemove(item.id)}
                        className="p-1.5 text-gray-500 hover:text-red-500 disabled:opacity-30"
                        disabled={!selectedItems[item.id]}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-6 text-center font-medium text-sm">{selectedItems[item.id] || 0}</span>
                      <button 
                        type="button"
                        onClick={() => handleItemAdd(item.id)}
                        className="p-1.5 text-tasca-warm hover:text-tasca-black"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {Object.keys(selectedItems).length > 0 && (
              <div className="bg-gray-50 p-3 md:p-4 rounded-lg border border-gray-200 mt-4">
                <h4 className="font-bold text-tasca-black mb-2 text-xs md:text-sm uppercase">Resumo dos Pratos</h4>
                <ul className="text-xs md:text-sm space-y-1 text-gray-600">
                  {getSelectedItemsDetails().map(item => (
                    <li key={item.id} className="flex justify-between">
                      <span>{item.qty}x {item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 md:gap-4 justify-between items-center">
          {step === 2 ? (
            <button 
              type="button" 
              onClick={() => setStep(1)}
              className="w-full sm:w-auto text-gray-500 hover:text-tasca-black font-medium px-4 py-2 order-2 sm:order-1"
            >
              Voltar
            </button>
          ) : (
            <div className="hidden sm:block"></div>
          )}
          
          <button 
            type="submit" 
            className="w-full sm:w-auto px-8 py-3 bg-tasca-warm text-tasca-black font-bold rounded-full hover:bg-tasca-darkbeige transition-colors duration-300 flex items-center justify-center gap-2 order-1 sm:order-2"
          >
            {step === 1 ? (
              <>Proximo <ChevronRight size={20} /></>
            ) : (
              "Solicitar Reserva"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}