export default function RecipeSkeleton() {
  return (
    <div className="cards" role="status" aria-label="Loading recipes">
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          className="h-80 rounded-3xl bg-stone-400/20 animate-pulse"
        />
      ))}
    </div>
  );
}
