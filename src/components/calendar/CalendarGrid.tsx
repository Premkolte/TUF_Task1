"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { useCalendarStore } from "@/store/calendarStore";
import { buildCalendarDays, WEEKDAY_LABELS } from "@/lib/utils";
import { DayCell } from "./DayCell";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";

export function CalendarGrid() {
  const {
    currentDate,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    isAnimating,
    animationDirection,
    clearSelection,
    selectedStart,
    selectedEnd,
  } = useCalendarStore();

  const [animKey, setAnimKey] = useState(0);
  const date = new Date(currentDate);
  const monthLabel = format(date, "MMMM");
  const yearLabel = format(date, "yyyy");

  const days = buildCalendarDays(date);

  useEffect(() => {
    if (!isAnimating) {
      setAnimKey((k) => k + 1);
    }
  }, [currentDate, isAnimating]);

  const isCurrentMonth =
    format(new Date(), "yyyy-MM") === format(date, "yyyy-MM");

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-baseline gap-2">
          <h1
            className="font-display font-bold leading-none"
            style={{
              fontSize: "clamp(22px, 4vw, 32px)",
              color: "var(--text-primary)",
            }}
          >
            {monthLabel}
          </h1>
          <span
            className="font-mono text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            {yearLabel}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {/* Today button */}
          {!isCurrentMonth && (
            <button
              onClick={goToToday}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 hover:scale-105 active:scale-95"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--accent-primary)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <CalendarDays size={12} />
              Today
            </button>
          )}

          {/* Prev */}
          <button
            onClick={goToPrevMonth}
            aria-label="Previous month"
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-150 hover:scale-110 active:scale-95"
            style={{
              background: "var(--bg-elevated)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <ChevronLeft size={15} />
          </button>

          {/* Next */}
          <button
            onClick={goToNextMonth}
            aria-label="Next month"
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-150 hover:scale-110 active:scale-95"
            style={{
              background: "var(--bg-elevated)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Clear selection */}
      {(selectedStart || selectedEnd) && (
        <button
          onClick={clearSelection}
          className="self-start mb-3 text-xs px-2 py-1 rounded transition-all"
          style={{ color: "var(--text-muted)", background: "var(--bg-elevated)" }}
        >
          Clear selection ✕
        </button>
      )}

      {/* Weekday labels */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAY_LABELS.map((label, i) => (
          <div
            key={label}
            className="text-center font-medium tracking-wide"
            style={{
              fontSize: "clamp(9px, 1.5vw, 11px)",
              color: i === 0 || i === 6 ? "var(--accent-secondary)" : "var(--text-muted)",
              paddingBottom: "6px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div
        key={animKey}
        role="grid"
        aria-label={`${monthLabel} ${yearLabel}`}
        className="grid grid-cols-7 flex-1 calendar-grid-enter"
        style={{ gap: "clamp(2px, 0.5vw, 4px)" }}
      >
        {days.map((day, idx) => (
          <DayCell key={`${format(day.date, "yyyy-MM-dd")}-${idx}`} day={day} />
        ))}
      </div>

      {/* Legend */}
      <div
        className="flex items-center gap-4 mt-4 pt-3 flex-wrap"
        style={{ borderTop: "1px solid var(--border-subtle)" }}
      >
        <LegendItem color="var(--day-today)" label="Today" />
        <LegendItem color="var(--day-selected)" label="Selected" />
        <LegendItem color="var(--day-range)" label="Range" />
        <LegendItem color="var(--accent-secondary)" label="Holiday" dot />
        <LegendItem color="var(--accent-primary)" label="Seasonal" dot />
      </div>
    </div>
  );
}

function LegendItem({
  color,
  label,
  dot,
}: {
  color: string;
  label: string;
  dot?: boolean;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div
        style={{
          width: dot ? 6 : 10,
          height: dot ? 6 : 10,
          borderRadius: dot ? "50%" : "3px",
          background: color,
          flexShrink: 0,
        }}
      />
      <span
        className="text-xs"
        style={{ color: "var(--text-muted)", fontSize: 10 }}
      >
        {label}
      </span>
    </div>
  );
}
