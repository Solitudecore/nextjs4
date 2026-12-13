"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat, Heart, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Container from "./ui/Container";
import { useFavorites } from "@/context/FavoritesContext";
export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { items } = useFavorites();
  return (
    <header>
      <Container>
        <div className="flex items-center justify-between h-19">
          <Link href="/" className="logo" onClick={() => setOpen(false)}>
            <ChefHat />
            Recipe<span>Hub</span>
          </Link>
          <nav className={open ? "flex" : "hidden md:flex"}>
            {["Home", "Recipes", "Search", "Favorites"].map((label) => {
              const href = label === "Home" ? "/" : "/" + label.toLowerCase();
              return (
                <Link
                  key={href}
                  href={href}
                  className={
                    path === href || path.startsWith(href + "/") ? "active" : ""
                  }
                  onClick={() => setOpen(false)}
                >
                  {label === "Search" && <Search />}
                  {label === "Favorites" && <Heart />}
                  {label}
                  {label === "Favorites" &&
                    items.length > 0 &&
                    " (" + items.length + ")"}
                </Link>
              );
            })}
          </nav>
          <div className="flex gap-2">
            <ThemeToggle />
            <button
              aria-label="Menu"
              aria-expanded={open}
              className="md:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
