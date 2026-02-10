import { useState } from "react";
import { CartContext } from "./CartContext";

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const addToCart = (product) => {
    const exists = cart.find((p) => p._id === product._id);
    let updated;

    if (exists) {
      updated = cart.map((p) =>
        p._id === product._id ? { ...p, qty: p.qty + 1 } : p
      );
    } else {
      updated = [...cart, { ...product, qty: 1 }];
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeFromCart = (productId) => {
  const updated = cart
    .map((p) => {
      if (p._id === productId) {
        if (p.qty > 1) {
          return { ...p, qty: p.qty - 1 }; // decrement qty
        } else {
          return null; // mark for removal
        }
      }
      return p;
    })
    .filter(Boolean); // remove nulls

  setCart(updated);
  localStorage.setItem("cart", JSON.stringify(updated));
};

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
