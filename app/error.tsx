"use client";
import Button from "@/components/ui/Button";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="empty">
      <h2>Couldn’t load recipes</h2>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
