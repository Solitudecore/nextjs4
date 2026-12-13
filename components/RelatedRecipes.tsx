"use client";
import { useRelatedRecipes } from "@/hooks/useRelatedRecipes";
import { RecipeGrid } from "./ApiRecipeCard";
export default function RelatedRecipes({
  id,
  tag,
}: {
  id: number;
  tag: string;
}) {
  const { recipes, error } = useRelatedRecipes(id, tag);

  return (
    <section>
      <h2>Related recipes</h2>
      {error && <p>Could not load suggestions.</p>}
      {!error && !recipes && <p>Loading…</p>}
      {recipes?.length === 0 && <p>No other recipes with this tag.</p>}
      {recipes && recipes.length > 0 && <RecipeGrid recipes={recipes} />}
    </section>
  );
}
