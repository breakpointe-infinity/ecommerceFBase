"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-[34px] h-[34px] rounded-sm border border-anchor-border-strong bg-white/5 flex items-center justify-center cursor-pointer text-anchor-text-muted transition-all duration-100 relative outline-none shrink-0 hover:bg-white/10 hover:text-white hover:border-white/20 focus-visible:ring-[3px] focus-visible:ring-accent/20"
      title="Toggle theme"
      aria-label="Toggle theme"
    >
      <Sun className="h-[15px] w-[15px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[15px] w-[15px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </button>
  );
}
