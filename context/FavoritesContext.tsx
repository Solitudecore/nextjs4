"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Recipe } from "@/types/recipe";
const Favorites = createContext<{
  items: Recipe[];
  toggle: (recipe: Recipe) => void;
  ready: boolean;
} | null>(null);
export const useFavorites = () => useContext(Favorites)!;
export default function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<Recipe[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("recipehub-favorites") || "[]",
        );
        if (Array.isArray(saved))
          setItems(saved.filter((item) => item?.id && item.image && item.name));
      } catch {
      } finally {
        setReady(true);
      }
    });
  }, []);
  function toggle(recipe: Recipe) {
    const next = items.some((r) => r.id === recipe.id)
      ? items.filter((r) => r.id !== recipe.id)
      : [recipe, ...items];
    setItems(next);
    try {
      localStorage.setItem("recipehub-favorites", JSON.stringify(next));
    } catch {}
  }
  return (
    <Favorites.Provider value={{ items, toggle, ready }}>
      {children}
    </Favorites.Provider>
  );
}
