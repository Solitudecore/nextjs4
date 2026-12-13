import RecipeFilter from "@/components/RecipeFilter";
import { getRecipes } from "@/lib/api/recipes";
import Link from "next/link";
export default async function Recipes({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const { recipes } = await getRecipes(tag);
  return (
    <>
      <h1>{tag || "All"} recipes</h1>
      {tag && (
        <Link href="/recipes" className="more">
          Clear tag ×
        </Link>
      )}
      <RecipeFilter key={tag} recipes={recipes} />
    </>
  );
}
