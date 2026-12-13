import Hero from "@/components/Hero";
import RecipeSection from "@/components/RecipeSection";
import RecipeTags from "@/components/RecipeTags";
import { getFeatured, getPopular, getTags } from "@/lib/api/recipes";
export const revalidate = 60;
export default async function Home() {
  const [featured, popular, tags] = await Promise.all([
    getFeatured(),
    getPopular(),
    getTags(),
  ]);
  return (
    <>
      {featured.recipes.length > 0 && <Hero recipe={featured.recipes[0]} />}
      <RecipeTags tags={tags} />
      <RecipeSection title="Featured recipes" recipes={featured.recipes} />
      <RecipeSection title="Popular recipes" recipes={popular.recipes} />
    </>
  );
}
