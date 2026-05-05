import { useEffect, useState } from "react";

export const useCart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("evolve_cart")) || [];
    setCart(stored);
  }, []);

  const removeItem = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);

    localStorage.setItem("evolve_cart", JSON.stringify(updated));
    setCart(updated);
  };

  const totalPrice = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace(/[^0-9]/g, ""));
    return sum + price;
  }, 0);

  return {
    cart,
    removeItem,
    totalPrice,
  };
};