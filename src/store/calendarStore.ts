"use client";

import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isWithinInterval,
  startOfDay,
} from "date-fns";

export interface Note {
  id: string;
  text: string;
  dateKey: string; // "YYYY-MM" for month notes, "YYYY-MM-DD:YYYY-MM-DD" for range
  createdAt: string;
  updatedAt: string;
  color?: string;
}

export interface Holiday {
  date: string; // "YYYY-MM-DD"
  name: string;
  type: "public" | "observance" | "seasonal";
}

export interface CalendarStore {
  // Navigation
  currentDate: string; // ISO string
  setCurrentDate: (date: Date) => void;
  goToNextMonth: () => void;
  goToPrevMonth: () => void;
  goToToday: () => void;

  // Selection
  selectedStart: string | null; // ISO string
  selectedEnd: string | null;
  hoverDate: string | null;
  setSelectedStart: (date: Date | null) => void;
  setSelectedEnd: (date: Date | null) => void;
  setHoverDate: (date: Date | null) => void;
  clearSelection: () => void;
  handleDayClick: (date: Date) => void;

  // Notes
  notes: Note[];
  addNote: (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => void;
  upsertNoteForKey: (dateKey: string, text: string, color?: string) => void;
  updateNote: (
    id: string,
    updates: Partial<Pick<Note, "text" | "color">>
  ) => void;
  deleteNote: (id: string) => void;
  clearNoteForKey: (key: string) => void;
  clearNotesForMonth: (monthKey: string) => void;
  getNoteForKey: (key: string) => Note | undefined;

  // Theme
  theme: "light" | "dark";
  toggleTheme: () => void;

  // UI State
  isAnimating: boolean;
  animationDirection: "next" | "prev";
  setAnimating: (val: boolean, direction?: "next" | "prev") => void;
}

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function dateToISO(date: Date): string {
  return startOfDay(date).toISOString();
}

const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(name);
      if (!raw) return null;
      JSON.parse(raw);
      return raw;
    } catch {
      window.localStorage.removeItem(name);
      return null;
    }
  },
  setItem: (name, value) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(name, value);
    } catch {
      // Swallow quota/private mode failures to keep UI functional.
    }
  },
  removeItem: (name) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(name);
    } catch {
      // noop
    }
  },
};

export const useCalendarStore = create<CalendarStore>()(
  persist(
    (set, get) => ({
      currentDate: new Date().toISOString(),
      selectedStart: null,
      selectedEnd: null,
      hoverDate: null,
      notes: [],
      theme: "light",
      isAnimating: false,
      animationDirection: "next",

      setCurrentDate: (date) => set({ currentDate: date.toISOString() }),

      goToNextMonth: () => {
        const current = new Date(get().currentDate);
        current.setMonth(current.getMonth() + 1);
        set({ animationDirection: "next", isAnimating: true });
        setTimeout(() => {
          set({ currentDate: current.toISOString(), isAnimating: false });
        }, 150);
      },

      goToPrevMonth: () => {
        const current = new Date(get().currentDate);
        current.setMonth(current.getMonth() - 1);
        set({ animationDirection: "prev", isAnimating: true });
        setTimeout(() => {
          set({ currentDate: current.toISOString(), isAnimating: false });
        }, 150);
      },

      goToToday: () => {
        set({ currentDate: new Date().toISOString() });
      },

      setSelectedStart: (date) =>
        set({ selectedStart: date ? dateToISO(date) : null }),

      setSelectedEnd: (date) =>
        set({ selectedEnd: date ? dateToISO(date) : null }),

      setHoverDate: (date) =>
        set({ hoverDate: date ? dateToISO(date) : null }),

      clearSelection: () =>
        set({ selectedStart: null, selectedEnd: null, hoverDate: null }),

      handleDayClick: (date) => {
        const { selectedStart, selectedEnd } = get();
        const dateISO = dateToISO(date);

        if (!selectedStart || selectedEnd) {
          // Start fresh selection
          set({ selectedStart: dateISO, selectedEnd: null });
        } else {
          // Complete the selection
          const start = new Date(selectedStart);
          if (date < start) {
            set({ selectedEnd: selectedStart, selectedStart: dateISO });
          } else if (isSameDay(date, start)) {
            set({ selectedEnd: dateISO });
          } else {
            set({ selectedEnd: dateISO });
          }
        }
      },

      addNote: (noteData) => {
        const note: Note = {
          ...noteData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ notes: [...state.notes, note] }));
      },

      upsertNoteForKey: (dateKey, text, color) => {
        set((state) => {
          const existing = state.notes.find((n) => n.dateKey === dateKey);
          if (existing) {
            return {
              notes: state.notes.map((n) =>
                n.id === existing.id
                  ? {
                      ...n,
                      text,
                      color: color ?? n.color,
                      updatedAt: new Date().toISOString(),
                    }
                  : n
              ),
            };
          }

          const note: Note = {
            id: generateId(),
            text,
            dateKey,
            color,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          return { notes: [...state.notes, note] };
        });
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id
              ? {
                  ...n,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : n
          ),
        }));
      },

      deleteNote: (id) => {
        set((state) => ({ notes: state.notes.filter((n) => n.id !== id) }));
      },

      clearNoteForKey: (key) => {
        set((state) => ({ notes: state.notes.filter((n) => n.dateKey !== key) }));
      },

      clearNotesForMonth: (monthKey) => {
        set((state) => ({
          notes: state.notes.filter((n) => !n.dateKey.startsWith(monthKey)),
        }));
      },

      getNoteForKey: (key) => {
        return get().notes.find((n) => n.dateKey === key);
      },

      toggleTheme: () => {
        const newTheme = get().theme === "light" ? "dark" : "light";
        set({ theme: newTheme });
        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle("dark", newTheme === "dark");
        }
      },

      setAnimating: (val, direction) =>
        set({
          isAnimating: val,
          ...(direction ? { animationDirection: direction } : {}),
        }),
    }),
    {
      name: "wall-calendar-store",
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({
        notes: state.notes,
        theme: state.theme,
        currentDate: state.currentDate,
      }),
    }
  )
);

// Utility selectors
export function useIsInRange(date: Date): boolean {
  const { selectedStart, selectedEnd, hoverDate } = useCalendarStore();
  if (!selectedStart) return false;

  const start = new Date(selectedStart);
  const end = selectedEnd
    ? new Date(selectedEnd)
    : hoverDate
    ? new Date(hoverDate)
    : null;

  if (!end) return false;

  const [rangeStart, rangeEnd] = start <= end ? [start, end] : [end, start];
  return isWithinInterval(startOfDay(date), { start: rangeStart, end: rangeEnd });
}

export function useIsSelected(date: Date): boolean {
  const { selectedStart, selectedEnd } = useCalendarStore();
  if (!selectedStart) return false;
  const d = startOfDay(date);
  if (isSameDay(d, new Date(selectedStart))) return true;
  if (selectedEnd && isSameDay(d, new Date(selectedEnd))) return true;
  return false;
}
