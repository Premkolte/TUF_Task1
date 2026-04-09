"use client";

import { Moon, Sun } from "lucide-react";
import { useCalendarStore } from "@/store/calendarStore";

export function ThemeToggle() {
  const { theme, toggleTheme } = useCalendarStore();

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border-subtle)",
        color: "var(--text-secondary)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="relative w-5 h-5">
        <Sun
          size={18}
          className="absolute inset-0 transition-all duration-300"
          style={{
            opacity: theme === "light" ? 1 : 0,
            transform: theme === "light" ? "rotate(0) scale(1)" : "rotate(90deg) scale(0)",
          }}
        />
        <Moon
          size={18}
          className="absolute inset-0 transition-all duration-300"
          style={{
            opacity: theme === "dark" ? 1 : 0,
            transform: theme === "dark" ? "rotate(0) scale(1)" : "rotate(-90deg) scale(0)",
          }}
        />
      </div>
    </button>
  );
}
