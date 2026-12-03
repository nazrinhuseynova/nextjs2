"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function read(key: string) {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}


export function useLocalStorage<T>(key: string, initial: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "",
  );

  const value = useMemo<T>(() => {
    if (!raw) return initial;

    try {
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  }, [raw, initial]);

  const setValue = useCallback(
    (next: T | ((previous: T) => T)) => {
      let current = initial;

      try {
        const stored = read(key);
        if (stored) current = JSON.parse(stored) as T;
      } catch {
        current = initial;
      }

      const resolved =
        typeof next === "function"
          ? (next as (previous: T) => T)(current)
          : next;

      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {

      }

      emit();
    },
    [key, initial],
  );

  return [value, setValue] as const;
}



export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

const EMPTY_CART: CartItem[] = [];

export function useCart() {
  const [items, setItems] = useLocalStorage<CartItem[]>(
    "beauty-cart",
    EMPTY_CART,
  );

  const add = (product: Omit<CartItem, "quantity">, quantity = 1) => {
    setItems((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
            : item,
        );
      }

      return [...previous, { ...product, quantity }];
    });
  };

  const setQuantity = (id: number, quantity: number) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(Math.max(quantity, 1), 99) }
          : item,
      ),
    );
  };

  const remove = (id: number) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
  };

  const clear = () => setItems([]);

  const count = items.reduce((total, item) => total + item.quantity, 0);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return { items, add, setQuantity, remove, clear, count, total };
}



const EMPTY_FAVORITES: number[] = [];

export function useFavorites() {
  const [ids, setIds] = useLocalStorage<number[]>(
    "beauty-favorites",
    EMPTY_FAVORITES,
  );

  const toggle = (id: number) => {
    setIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  return { ids, has: (id: number) => ids.includes(id), toggle };
}