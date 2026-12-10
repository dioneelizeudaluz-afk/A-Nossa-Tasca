import { Plus, Minus } from "lucide-react";
import { useCart } from "../../context/CartContext";

export function MenuCard({ item }) {
  const { items, addItem, removeItem } = useCart();
  const qty = items[item.id] || 0;

  return (
    <div className="bg-tasca-card p-4 md:p-6 rounded-xl shadow-md border border-tasca-border hover:border-tasca-gold/30 transition-all duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-2 gap-4">
        <h3 className="text-lg md:text-xl font-serif font-bold text-white leading-tight">{item.name}</h3>
        <span className="text-tasca-gold font-bold whitespace-nowrap text-sm md:text-base bg-tasca-gold/10 px-2 py-1 rounded">
          {item.price > 0 ? `${item.price} MZN` : "Sob Consulta"}
        </span>
      </div>
      {item.desc && (
        <p className="text-tasca-beige/70 text-xs md:text-sm leading-relaxed mb-4 flex-grow">{item.desc}</p>
      )}
      
      <div className="mt-auto pt-4 flex items-center justify-between border-t border-tasca-border/50">
        <span className="text-sm text-tasca-beige font-medium">Adicionar</span>
        <div className="flex items-center gap-3 bg-tasca-black rounded-full p-1 border border-tasca-border">
          <button 
            onClick={() => removeItem(item.id)}
            className={`p-1.5 rounded-full transition-colors ${
              qty > 0 
                ? "text-white hover:bg-tasca-border" 
                : "text-tasca-border cursor-not-allowed"
            }`}
            disabled={qty === 0}
          >
            <Minus size={16} />
          </button>
          <span className="w-4 text-center text-sm font-bold text-white">{qty}</span>
          <button 
            onClick={() => addItem(item.id)}
            className="p-1.5 rounded-full text-tasca-black bg-tasca-gold hover:bg-tasca-goldhover transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}