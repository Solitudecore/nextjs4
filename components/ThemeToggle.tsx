"use client";
import { useContext } from "react";
import { Sun, Moon } from "lucide-react";
import { ThemeContext } from "@/context/ThemeContext";
export default function ThemeToggle() {
  const { dark, toggle } = useContext(ThemeContext);
  return (
    <button
      aria-label="Dark mode"
      aria-pressed={dark}
      className="circle"
      onClick={toggle}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
