"use client";
import { useState } from "react";
import type { Recipe } from "@/types/recipe";
import { RecipeGrid } from "./ApiRecipeCard";
export default function RecipeFilter({ recipes }: { recipes: Recipe[] }) {
  const [filters, setFilters] = useState({ cuisine: "", difficulty: "" });
  const fields = ["cuisine", "difficulty"] as const;
  const results = recipes.filter(
    (recipe) =>
      (!filters.cuisine || recipe.cuisine === filters.cuisine) &&
      (!filters.difficulty || recipe.difficulty === filters.difficulty),
  );
  return (
    <>
      <div className="toolbar">
        {fields.map((field) => (
          <select
            key={field}
            aria-label={field}
            value={filters[field]}
            onChange={(e) =>
              setFilters({ ...filters, [field]: e.target.value })
            }
          >
            <option value="">
              {field === "cuisine" ? "All cuisines" : "Any difficulty"}
            </option>
            {[...new Set(recipes.map((recipe) => recipe[field]))]
              .sort()
              .map((option) => (
                <option key={option}>{option}</option>
              ))}
          </select>
        ))}
        <span>{results.length} recipes</span>
      </div>
      <RecipeGrid recipes={results} />
    </>
  );
}
