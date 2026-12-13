import { useState, useEffect } from "react";
import { clientFetcher } from "@/lib/api/client-fetcher";
import type { Recipe, RecipeResponse } from "@/types/recipe";
export function useRelatedRecipes(id: number, tag: string) {
  const [recipes, setRecipes] = useState<Recipe[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    clientFetcher("/recipes/tag/" + encodeURIComponent(tag), controller.signal)
      .then((data: RecipeResponse) => {
        if (!controller.signal.aborted)
          setRecipes(data.recipes.filter((r) => r.id !== id).slice(0, 4));
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [id, tag]);
  return { recipes, error };
}
