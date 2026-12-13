import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getRecipeById } from "@/lib/api/recipes";
import { ApiError } from "@/lib/api/http";
import FavoriteButton from "@/components/FavoriteButton";
import RelatedRecipes from "@/components/RelatedRecipes";
export default async function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const recipe = await getRecipeById(id).catch((error) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });
  return (
    <>
      <Link className="more" href="/recipes">
        ← All recipes
      </Link>
      <div className="grid md:grid-cols-2 gap-9 my-8 items-center">
        <Image
          src={recipe.image}
          alt={recipe.name}
          width={700}
          height={520}
          className="w-full aspect-[4/3] object-cover rounded-3xl"
        />
        <div>
          <div className="eyebrow">
            {recipe.cuisine} · {recipe.difficulty}
          </div>
          <h1 className="mt-4">{recipe.name}</h1>
          <p>
            ★ {recipe.rating} ({recipe.reviewCount} reviews)
          </p>
          <div className="toolbar">
            Prep {recipe.prepTimeMinutes} min · Cook {recipe.cookTimeMinutes}{" "}
            min · Serves {recipe.servings} · {recipe.caloriesPerServing} kcal
            per serving
          </div>
          <FavoriteButton recipe={recipe} />
        </div>
      </div>
      <div className="grid md:grid-cols-[2fr_3fr] gap-10 my-14">
        <section>
          <h2>Ingredients</h2>
          <ul className="list-disc">
            {recipe.ingredients.map((ingredient, i) => (
              <li key={i}>{ingredient}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Instructions</h2>
          <ol className="list-decimal">
            {recipe.instructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
      <RelatedRecipes
        key={id}
        id={recipe.id}
        tag={
          recipe.tags.includes(recipe.cuisine)
            ? recipe.cuisine
            : recipe.tags[0] || recipe.cuisine
        }
      />
    </>
  );
}
