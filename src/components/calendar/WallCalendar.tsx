"use client";

import { useCalendarStore } from "@/store/calendarStore";
import { useThemePersistence, useKeyboardNavigation } from "@/hooks/useCalendar";
import { MonthPanel } from "./MonthPanel";
import { CalendarGrid } from "./CalendarGrid";
import { SelectionSummary } from "./SelectionSummary";
import { HolidayList } from "./HolidayList";
import { NotesPanel } from "@/components/notes/NotesPanel";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { format } from "date-fns";

function CalendarInner() {
  useThemePersistence();
  useKeyboardNavigation();

  const { currentDate, selectedStart } = useCalendarStore();
  const date = new Date(currentDate);

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Top bar */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3"
        style={{
          background: "var(--bg-primary)",
          borderBottom: "1px solid var(--border-subtle)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-3">
          {/* Calendar ring decoration */}
          <div className="flex gap-1.5">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full border-2"
                style={{
                  borderColor: "var(--accent-primary)",
                  background: "transparent",
                  opacity: 0.6 + i * 0.13,
                }}
              />
            ))}
          </div>
          <div>
            <h1
              className="font-display font-bold leading-none text-base sm:text-lg"
              style={{ color: "var(--text-primary)" }}
            >
              Wall Calendar
            </h1>
            <p
              className="text-xs hidden sm:block"
              style={{ color: "var(--text-muted)", letterSpacing: "0.05em" }}
            >
              {format(date, "MMMM yyyy")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs"
            style={{
              background: "var(--bg-elevated)",
              color: "var(--text-muted)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <kbd className="font-mono">←→↑↓</kbd>
            <span>navigate</span>
            <span className="opacity-40">·</span>
            <kbd className="font-mono">Enter</kbd>
            <span>select</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] xl:grid-cols-[1fr_1.5fr] gap-5 lg:gap-6 xl:gap-8">

          {/* Left column — Hero + Notes + Holidays */}
          <div className="flex flex-col gap-4 lg:gap-5">
            <MonthPanel />
            <NotesPanel />
            <HolidayList />
          </div>

          {/* Right column — Calendar */}
          <div className="flex flex-col gap-4">
            {/* Calendar card */}
            <div
              className="rounded-2xl lg:rounded-3xl flex-1 p-4 sm:p-5 lg:p-6 flex flex-col relative overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                boxShadow: "var(--shadow-xl)",
              }}
            >
              {/* Decorative corner */}
              <div
                className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at top right, var(--day-range) 0%, transparent 70%)",
                  opacity: 0.5,
                }}
              />

              {/* Binding strip at top */}
              <div
                className="absolute top-0 inset-x-0 h-0.5 rounded-t-3xl"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--accent-warm) 30%, var(--accent-primary) 70%, transparent)",
                  opacity: 0.6,
                }}
              />

              <CalendarGrid />
            </div>

            {/* Selection summary */}
            {selectedStart && <SelectionSummary />}

            {/* Keyboard shortcuts hint */}
            <div
              className="rounded-xl p-3 flex flex-wrap gap-x-4 gap-y-1"
              style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <ShortcutHint keys={["Click"]} label="start selection" />
              <ShortcutHint keys={["Click ×2"]} label="complete range" />
              <ShortcutHint keys={["PgUp", "PgDn"]} label="prev/next month" />
              <ShortcutHint keys={["Esc"]} label="clear" />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        className="text-center py-4 text-xs"
        style={{ color: "var(--text-muted)", borderTop: "1px solid var(--border-subtle)" }}
      >
        Wall Calendar · Notes & selections saved to localStorage · Built with Next.js & Tailwind
      </footer>
    </div>
  );
}

function ShortcutHint({ keys, label }: { keys: string[]; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-1">
        {keys.map((k) => (
          <kbd
            key={k}
            className="px-1.5 py-0.5 rounded text-xs font-mono"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-medium)",
              color: "var(--text-secondary)",
              fontSize: 10,
            }}
          >
            {k}
          </kbd>
        ))}
      </div>
      <span style={{ color: "var(--text-muted)", fontSize: 10 }}>{label}</span>
    </div>
  );
}

export function WallCalendar() {
  return <CalendarInner />;
}
