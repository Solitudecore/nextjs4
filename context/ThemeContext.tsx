"use client";
import { createContext, useState, useEffect, type ReactNode } from "react";
export const ThemeContext = createContext({ dark: false, toggle: () => {} });
export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    queueMicrotask(() => {
      try {
        setDark(localStorage.getItem("recipehub-theme") === "dark");
      } catch {}
    });
  }, []);
  function toggle() {
    setDark(!dark);
    try {
      localStorage.setItem("recipehub-theme", dark ? "light" : "dark");
    } catch {}
  }
  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      <div className={dark ? "dark" : ""}>
        <div className="shell">{children}</div>
      </div>
    </ThemeContext.Provider>
  );
}
