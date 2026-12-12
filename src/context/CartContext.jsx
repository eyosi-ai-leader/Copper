"use client";
import { createContext, useEffect, useMemo, useReducer, useState } from "react";
import { products } from "@/data/products";

export const CartContext = createContext(null);

// state is a list of { id, qty }. Prices come from products.js, so they can never go stale.
function reducer(state, action) {
  switch (action.type) {
    case "load":
      return action.items;
    case "add": {
      const found = state.find((i) => i.id === action.id);
      return found
        ? state.map((i) => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { id: action.id, qty: 1 }];
    }
    case "set":
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: action.qty } : i))
        .filter((i) => i.qty > 0);
    case "remove":
      return state.filter((i) => i.id !== action.id);
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("cart") || "[]");
      if (Array.isArray(saved)) dispatch({ type: "load", items: saved.filter((i) => i && i.id && i.qty > 0) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("cart", JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const value = useMemo(() => {
    const lines = items
      .map((i) => {
        const product = products.find((p) => p.id === i.id);
        return product ? { ...product, qty: i.qty } : null;
      })
      .filter(Boolean);
    return {
      ready,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
      add: (id) => dispatch({ type: "add", id }),
      setQty: (id, qty) => dispatch({ type: "set", id, qty }),
      remove: (id) => dispatch({ type: "remove", id }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [items, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}