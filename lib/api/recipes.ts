import { apiGet } from "./http";
import type { Recipe, RecipeResponse } from "@/types/recipe";
export const getRecipes = (tag?: string) =>
  apiGet<RecipeResponse>(
    "/recipes" + (tag ? "/tag/" + encodeURIComponent(tag) : "") + "?limit=0",
  );
export const getFeatured = () => apiGet<RecipeResponse>("/recipes?limit=8");
export const getPopular = () =>
  apiGet<RecipeResponse>("/recipes?sortBy=rating&order=desc&limit=8");
export const getTags = () => apiGet<string[]>("/recipes/tags");
export const getRecipeById = (id: string) => apiGet<Recipe>("/recipes/" + id);
