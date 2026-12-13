import Link from "next/link";
import Image from "next/image";
import { Star, Clock, Flame, ArrowUpRight } from "lucide-react";
import type { Recipe } from "@/types/recipe";
import FavoriteButton from "./FavoriteButton";
import Badge from "./ui/Badge";
export default function ApiRecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article>
      <div className="photo">
        <Image fill src={recipe.image} alt={recipe.name} />
        <FavoriteButton recipe={recipe} />
        <Badge>
          <Star />
          {recipe.rating}
        </Badge>
      </div>
      <div className="p-5">
        <div className="eyebrow">
          {recipe.cuisine} · {recipe.difficulty}
        </div>
        <h3>
          <Link href={"/recipes/" + recipe.id}>{recipe.name}</Link>
        </h3>
        <div className="meta">
          <Clock />
          {recipe.prepTimeMinutes} min prep <Flame />
          {recipe.caloriesPerServing} kcal
        </div>
        <Link className="more" href={"/recipes/" + recipe.id}>
          View details <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
}
export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return recipes.length ? (
    <div className="cards">
      {recipes.map((recipe) => (
        <ApiRecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  ) : (
    <p className="empty">No recipes found. Try another search or filter.</p>
  );
}
