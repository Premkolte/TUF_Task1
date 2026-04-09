"use client";

import { format, differenceInDays, isSameDay } from "date-fns";
import { CalendarRange, X } from "lucide-react";
import { useCalendarStore } from "@/store/calendarStore";
import { formatRangeDisplay } from "@/lib/utils";

export function SelectionSummary() {
  const { selectedStart, selectedEnd, clearSelection } = useCalendarStore();

  if (!selectedStart) return null;

  const start = new Date(selectedStart);
  const end = selectedEnd ? new Date(selectedEnd) : null;

  const dayCount = end
    ? differenceInDays(end, start) + 1
    : 1;

  const isRange = end && !isSameDay(start, end);

  return (
    <div
      className="flex items-center gap-3 px-3 py-2 rounded-xl animate-slide-up"
      style={{
        background: "var(--day-range)",
        border: "1px solid var(--border-subtle)",
      }}
    >
      <CalendarRange size={14} style={{ color: "var(--accent-primary)", flexShrink: 0 }} />

      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-medium truncate"
          style={{ color: "var(--text-primary)" }}
        >
          {end ? formatRangeDisplay(start, end) : format(start, "MMMM d, yyyy")}
        </p>
        {isRange && (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {dayCount} day{dayCount !== 1 ? "s" : ""} selected
          </p>
        )}
        {!end && (
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Click another day to complete range
          </p>
        )}
      </div>

      <button
        onClick={clearSelection}
        className="flex-shrink-0 rounded-lg p-1 transition-all hover:scale-110"
        style={{ color: "var(--text-muted)" }}
        aria-label="Clear selection"
      >
        <X size={14} />
      </button>
    </div>
  );
}
