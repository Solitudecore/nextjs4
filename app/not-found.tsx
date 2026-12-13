import Link from "next/link";
export default function Missing() {
  return (
    <div className="empty">
      <h1>Page not found</h1>
      <Link className="more" href="/">
        Back home
      </Link>
    </div>
  );
}
