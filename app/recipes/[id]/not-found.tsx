import Link from "next/link";
export default function Missing() {
  return (
    <div className="empty">
      <h1>Recipe not found</h1>
      <Link className="more" href="/recipes">
        Browse recipes
      </Link>
    </div>
  );
}
