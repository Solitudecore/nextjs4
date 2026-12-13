import useSWR from "swr";
import { clientFetcher } from "@/lib/api/client-fetcher";
import type { RecipeResponse } from "@/types/recipe";
export const limit = 12;
export function useRecipes(query: string, page: number) {
  const path = query
    ? "/recipes/search?q=" + encodeURIComponent(query) + "&"
    : "/recipes?";
  return useSWR<RecipeResponse>(
    path + "limit=" + limit + "&skip=" + (page - 1) * limit,
    clientFetcher,
    {
      keepPreviousData: true,
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    },
  );
}
