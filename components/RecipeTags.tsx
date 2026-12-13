import Link from "next/link";
export default function RecipeTags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      <Link href="/recipes">All recipes</Link>
      {tags.map((t) => (
        <Link key={t} href={"/recipes?tag=" + encodeURIComponent(t)}>
          {t}
        </Link>
      ))}
    </div>
  );
}
