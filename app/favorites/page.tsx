"use client";
import { useFavorites } from "@/context/FavoritesContext";
import { RecipeGrid } from "@/components/ApiRecipeCard";
import RecipeSkeleton from "@/components/RecipeSkeleton";
import Link from "next/link";
export default function Favorites() {
  const { items, ready } = useFavorites();
  return (
    <>
      <h1>My favorites</h1>
      {!ready ? (
        <RecipeSkeleton />
      ) : items.length ? (
        <RecipeGrid recipes={items} />
      ) : (
        <div className="empty">
          Tap the heart on a recipe to save it here.
          <br />
          <Link className="more" href="/recipes">
            Explore recipes →
          </Link>
        </div>
      )}
    </>
  );
}
