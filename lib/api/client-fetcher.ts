export async function clientFetcher(path: string, signal?: AbortSignal) {
  const res = await fetch(
    (process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com") + path,
    { signal, cache: "no-store" },
  );
  if (!res.ok) throw new Error("Cannot load recipes");
  return res.json();
}
