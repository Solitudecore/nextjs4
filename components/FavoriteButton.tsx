"use client";
import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import type { Recipe } from "@/types/recipe";
export default function FavoriteButton({ recipe }: { recipe: Recipe }) {
  const { items, toggle, ready } = useFavorites();
  const saved = items.some((r) => r.id === recipe.id);
  return (
    <button
      disabled={!ready}
      className="circle"
      aria-label={
        (saved ? "Remove from favorites: " : "Add to favorites: ") + recipe.name
      }
      aria-pressed={saved}
      onClick={() => toggle(recipe)}
    >
      <Heart fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
