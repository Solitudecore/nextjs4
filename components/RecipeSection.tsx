import { RecipeGrid } from "./ApiRecipeCard";
import type { Recipe } from "@/types/recipe";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function RecipeSection({
  title,
  recipes,
}: {
  title: string;
  recipes: Recipe[];
}) {
  return (
    <section className="mb-14">
      <div className="heading">
        <h2>{title}</h2>
        <Link className="more" href="/recipes">
          View all <ArrowRight />
        </Link>
      </div>
      <RecipeGrid recipes={recipes} />
    </section>
  );
}
