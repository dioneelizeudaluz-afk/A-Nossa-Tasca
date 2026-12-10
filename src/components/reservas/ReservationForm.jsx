import { useState } from "react";
import { RESTAURANT_INFO } from "../../lib/constants";
import { CheckCircle2, ChevronRight, ShoppingBag, Trash2, Calendar } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

export function ReservationForm() {
  const { cartDetails, totalItems, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert("Por favor, preencha os campos obrigatorios.");
      return;
    }
    setSubmitted(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <div className="bg-tasca-card p-6 md:p-12 rounded-xl shadow-2xl text-center border border-tasca-gold/30">
        <div className="w-20 h-20 bg-green-900/30 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">Pedido Enviado</h2>
        <p className="text-tasca-beige mb-8 leading-relaxed text-sm md:text-base">
          O seu pedido de reserva foi registado com sucesso. <br className="hidden md:block"/>
          <strong className="text-white">Nota:</strong> A reserva encontra-se pendente de confirmacao. Entraremos em contacto via telefone.
        </p>
        
        <div className="bg-tasca-darkgray p-6 rounded-lg text-left mb-8 border border-tasca-border">
          <h3 className="font-bold text-tasca-gold mb-4 uppercase tracking-wider text-sm">Resumo do Pedido</h3>
          <ul className="space-y-3 text-sm text-tasca-beige">
            <li><strong className="text-white">Nome:</strong> {formData.name}</li>
            <li><strong className="text-white">Data:</strong> {formData.date} as {formData.time}</li>
            <li><strong className="text-white">Pessoas:</strong> {formData.guests}</li>
          </ul>
        </div>
        
        <p className="text-sm text-tasca-beige/60 mb-6">
          Para confirmar mais rapidamente, ligue para:
        </p>
        <a 
          href={`tel:${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
          className="inline-flex items-center justify-center w-full px-6 py-3 bg-tasca-gold text-tasca-black font-bold rounded-full hover:bg-tasca-goldhover transition-colors"
        >
          Ligar: {RESTAURANT_INFO.phone}
        </a>
      </div>
    );
  }

  return (
    <div className="bg-tasca-card rounded-xl shadow-2xl border border-tasca-border overflow-hidden">
      <div className="bg-tasca-darkgray text-white p-6 border-b border-tasca-border">
        <h2 className="text-2xl font-serif font-bold mb-2 flex items-center gap-2">
          <Calendar className="text-tasca-gold" size={24} /> Solicitar Reserva
        </h2>
        <p className="text-tasca-beige text-sm">Preencha os seus dados para confirmar a mesa.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8">
        
        <div className="space-y-6">
          {/* Dados Pessoais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-tasca-beige mb-2">Nome Completo *</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-tasca-black border border-tasca-border text-white rounded-lg focus:ring-2 focus:ring-tasca-gold focus:border-tasca-gold outline-none transition-all"
                placeholder="O seu nome"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-tasca-beige mb-2">Telefone *</label>
              <input 
                type="tel" 
                name="phone" 
                value={formData.phone} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-tasca-black border border-tasca-border text-white rounded-lg focus:ring-2 focus:ring-tasca-gold focus:border-tasca-gold outline-none transition-all"
                placeholder="+258 84 000 0000"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-tasca-beige mb-2">Data *</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-tasca-black border border-tasca-border text-white rounded-lg focus:ring-2 focus:ring-tasca-gold focus:border-tasca-gold outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-tasca-beige mb-2">Hora *</label>
              <input 
                type="time" 
                name="time" 
                value={formData.time} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-tasca-black border border-tasca-border text-white rounded-lg focus:ring-2 focus:ring-tasca-gold focus:border-tasca-gold outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-tasca-beige mb-2">Pessoas *</label>
              <select 
                name="guests" 
                value={formData.guests} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-tasca-black border border-tasca-border text-white rounded-lg focus:ring-2 focus:ring-tasca-gold focus:border-tasca-gold outline-none transition-all"
              >
                {[1,2,3,4,5,6,7,8,9,10].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Pessoa' : 'Pessoas'}</option>
                ))}
                <option value="10+">Mais de 10</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-tasca-beige mb-2">Observacoes</label>
            <textarea 
              name="notes" 
              value={formData.notes} 
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-tasca-black border border-tasca-border text-white rounded-lg focus:ring-2 focus:ring-tasca-gold focus:border-tasca-gold outline-none transition-all resize-none h-24"
              placeholder="Alergias, celebracao especial..."
            />
          </div>
        </div>

        {/* Resumo do Carrinho */}
        <div className="mt-8 bg-tasca-black p-4 rounded-lg border border-tasca-border">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <ShoppingBag size={18} className="text-tasca-gold" /> 
            Pratos Selecionados ({totalItems})
          </h3>
          
          {cartDetails.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-tasca-beige/60 text-sm mb-2">Nao selecionou nenhum prato.</p>
              <Link to="/menu" className="text-tasca-gold text-sm hover:underline">
                Explorar Menu
              </Link>
            </div>
          ) : (
            <ul className="space-y-2 mb-4">
              {cartDetails.map(item => (
                <li key={item.id} className="flex justify-between text-sm text-tasca-beige">
                  <span>{item.qty}x {item.name}</span>
                  <span>{item.price > 0 ? `${item.price * item.qty} MZN` : "-"}</span>
                </li>
              ))}
            </ul>
          )}
          
          {cartDetails.length > 0 && (
            <div className="pt-4 border-t border-tasca-border text-xs text-tasca-beige/50">
              * A selecao e indicativa. A disponibilidade sera confirmada pela nossa equipa.
            </div>
          )}
        </div>

        <div className="mt-8">
          <button 
            type="submit" 
            className="w-full px-8 py-4 bg-tasca-gold text-tasca-black font-bold rounded-full hover:bg-tasca-goldhover transition-colors duration-300 flex items-center justify-center gap-2 text-lg"
          >
            Solicitar Reserva <ChevronRight size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}