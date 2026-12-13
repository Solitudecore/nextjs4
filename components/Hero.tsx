import Image from "next/image";
import Link from "next/link";
import { Search, ArrowRight, Utensils } from "lucide-react";
import type { Recipe } from "@/types/recipe";
export default function Hero({ recipe }: { recipe: Recipe }) {
  return (
    <section className="hero">
      <Image fill priority src={recipe.image} alt={recipe.name} />
      <div className="relative">
        <div className="eyebrow flex items-center gap-2">
          <Utensils size={16} />
          Kitchen favorite
        </div>
        <h1>
          What’s cooking
          <br />
          <em>today?</em>
        </h1>
        <form action="/search">
          <Search />
          <input
            aria-label="Search recipes"
            name="q"
            placeholder="Search recipes or ingredients…"
          />
          <button aria-label="Search">
            <ArrowRight />
          </button>
        </form>
      </div>
      <Link href={"/recipes/" + recipe.id}>
        {recipe.name} <ArrowRight size={17} />
      </Link>
    </section>
  );
}
