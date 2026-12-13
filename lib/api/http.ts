import "server-only";
export class ApiError extends Error {
  constructor(public status: number) {
    super("Recipe service returned " + status);
  }
}
export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(
    (process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com") + path,
    { cache: "force-cache", next: { revalidate: 60 } },
  );
  if (!res.ok) throw new ApiError(res.status);
  return res.json();
}
