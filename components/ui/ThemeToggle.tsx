"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, SunMoon } from "lucide-react";
import { portfolio } from "@/data/portfolio";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const initialTheme =
      storedTheme === "light" || storedTheme === "dark" ? storedTheme : preferredTheme;

    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function toggleTheme() {
    const currentTheme =
      theme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  }

  const Icon = theme === "light" ? Moon : theme === "dark" ? Sun : SunMoon;

  return (
    <button
      className="theme-toggle icon-button"
      type="button"
      onClick={toggleTheme}
      aria-label={portfolio.navigation.themeLabel}
      title={portfolio.navigation.themeLabel}
    >
      <Icon aria-hidden="true" size={18} strokeWidth={1.7} />
    </button>
  );
}
