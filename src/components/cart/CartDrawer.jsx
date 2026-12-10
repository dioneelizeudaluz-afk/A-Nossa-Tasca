import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { menuData } from "../../lib/menuData";

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartDetails, totalItems, totalPrice, addItem, removeItem } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-tasca-darkgray z-[70] shadow-2xl flex flex-col border-l border-tasca-border transition-transform transform translate-x-0">
        
        <div className="flex items-center justify-between p-6 border-b border-tasca-border">
          <h2 className="text-xl font-serif font-bold text-tasca-gold flex items-center gap-2">
            <ShoppingBag size={20} /> A Sua Selecao
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-tasca-beige hover:text-white transition-colors p-1"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartDetails.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center opacity-60">
              <ShoppingBag size={48} className="text-tasca-border mb-4" />
              <p className="text-tasca-beige">O seu carrinho esta vazio.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-tasca-gold underline text-sm"
              >
                Explorar o Menu
              </button>
            </div>
          ) : (
            cartDetails.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-tasca-border/50 pb-4">
                <div className="flex-1">
                  <h3 className="font-medium text-white">{item.name}</h3>
                  <p className="text-sm text-tasca-beige mt-1">
                    {item.price > 0 ? `${item.price} MZN` : "Preco a informar"}
                  </p>
                </div>
                <div className="flex items-center gap-3 bg-tasca-black rounded-lg p-1 border border-tasca-border">
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="p-1 text-tasca-beige hover:text-red-400"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                  <button 
                    onClick={() => addItem(item.id)}
                    className="p-1 text-tasca-beige hover:text-tasca-gold"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartDetails.length > 0 && (
          <div className="p-6 border-t border-tasca-border bg-tasca-black/50">
            <div className="flex justify-between items-center mb-6">
              <span className="text-tasca-beige">Total Estimado</span>
              <span className="text-2xl font-bold text-tasca-gold">
                {totalPrice > 0 ? `${totalPrice} MZN` : "-"}
              </span>
            </div>
            <Link 
              to="/reservas"
              onClick={() => setIsCartOpen(false)}
              className="w-full bg-tasca-gold text-tasca-black font-bold py-3 rounded-lg flex items-center justify-center hover:bg-tasca-goldhover transition-colors"
            >
              Avancar para Reserva ({totalItems})
            </Link>
            <p className="text-xs text-center text-tasca-beige/50 mt-4">
              A selecao e apenas indicativa. A disponibilidade sera confirmada.
            </p>
          </div>
        )}
      </div>
    </>
  );
}