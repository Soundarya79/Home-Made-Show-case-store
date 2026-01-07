import React, { createContext, useState, useContext } from "react";

// Create and export context
const AppContext = createContext();

// Context Provider component
export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => setCart((prev) => [...prev, product]);
  const addToWishlist = (product) => setWishlist((prev) => [...prev, product]);

  return (
    <AppContext.Provider
      value={{ user, setUser, cart, addToCart, wishlist, addToWishlist }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook for using context easily
export function useAppContext() {
  return useContext(AppContext);
}
