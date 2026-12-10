import { createContext, useContext, useState, useEffect } from "react";
import { menuData } from "../lib/menuData";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addItem = (id) => {
    setItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const removeItem = (id) => {
    setItems((prev) => {
      const newItems = { ...prev };
      if (newItems[id] > 1) {
        newItems[id] -= 1;
      } else {
        delete newItems[id];
      }
      return newItems;
    });
  };

  const clearCart = () => {
    setItems({});
  };

  const totalItems = Object.values(items).reduce((sum, qty) => sum + qty, 0);
  
  const cartDetails = Object.entries(items).map(([id, qty]) => {
    const dish = menuData.find((d) => d.id === id);
    return { ...dish, qty };
  });

  const totalPrice = cartDetails.reduce((sum, item) => {
    return sum + (item.price * item.qty);
  }, 0);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  return (
    <CartContext.Provider
      value={{
        items,
        cartDetails,
        totalItems,
        totalPrice,
        addItem,
        removeItem,
        clearCart,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}