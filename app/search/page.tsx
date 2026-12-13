"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
import { limit, useRecipes } from "@/hooks/useRecipes";
import Pagination from "@/components/Pagination";
import RecipeSkeleton from "@/components/RecipeSkeleton";
import { RecipeGrid } from "@/components/ApiRecipeCard";
import Button from "@/components/ui/Button";
function Search() {
  const params = useSearchParams();
  const [input, setInput] = useState(params.get("q") || "");
  const [page, setPage] = useState(1);
  const query = useDebounce(input.trim(), 500);
  const { data, error, isValidating, mutate } = useRecipes(query, page);
  return (
    <>
      <h1>Search recipes</h1>
      <div className="toolbar">
        <input
          className="flex-1 min-w-32"
          type="search"
          aria-label="Search recipes"
          value={input}
          placeholder="Try pizza or chicken…"
          onChange={(e) => {
            setInput(e.target.value);
            setPage(1);
          }}
        />
        <Button disabled={isValidating} onClick={() => mutate()}>
          Refresh
        </Button>
      </div>
      {error ? (
        <p role="alert">Search failed. Press Refresh to try again.</p>
      ) : !data ? (
        <RecipeSkeleton />
      ) : (
        <>
          <p className="mb-5" aria-live="polite">
            {isValidating || query !== input.trim()
              ? "Updating…"
              : data.total + " results"}
          </p>
          <RecipeGrid recipes={data.recipes} />
          <Pagination
            page={page}
            pages={Math.ceil(data.total / limit)}
            onChange={(p) => {
              setPage(p);
              window.scrollTo(0, 0);
            }}
          />
        </>
      )}
    </>
  );
}
export default function SearchPage() {
  return (
    <Suspense fallback={<RecipeSkeleton />}>
      <Search />
    </Suspense>
  );
}
