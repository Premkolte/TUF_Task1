"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { addDays, subDays, addWeeks, subWeeks } from "date-fns";
import { useCalendarStore } from "@/store/calendarStore";

export function useKeyboardNavigation() {
  const { handleDayClick, clearSelection, goToNextMonth, goToPrevMonth } =
    useCalendarStore();

  const focusedDate = useRef<Date>(new Date());

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLInputElement
      )
        return;

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          focusedDate.current = addDays(focusedDate.current, 1);
          break;
        case "ArrowLeft":
          e.preventDefault();
          focusedDate.current = subDays(focusedDate.current, 1);
          break;
        case "ArrowDown":
          e.preventDefault();
          focusedDate.current = addWeeks(focusedDate.current, 1);
          break;
        case "ArrowUp":
          e.preventDefault();
          focusedDate.current = subWeeks(focusedDate.current, 1);
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          handleDayClick(focusedDate.current);
          break;
        case "Escape":
          e.preventDefault();
          clearSelection();
          break;
        case "PageDown":
          e.preventDefault();
          goToNextMonth();
          break;
        case "PageUp":
          e.preventDefault();
          goToPrevMonth();
          break;
        default:
          return;
      }
    },
    [handleDayClick, clearSelection, goToNextMonth, goToPrevMonth]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}

export function useThemePersistence() {
  const { theme } = useCalendarStore();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);
}

export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}
