"use client";

import { useMemo } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from "date-fns";
import { Sparkles } from "lucide-react";
import { useCalendarStore } from "@/store/calendarStore";
import { getHoliday } from "@/lib/utils";

export function HolidayList() {
  const { currentDate } = useCalendarStore();

  const holidays = useMemo(() => {
    const current = new Date(currentDate);
    const start = startOfMonth(current);
    const end = endOfMonth(current);
    return eachDayOfInterval({ start, end })
      .map((d) => ({ date: d, holiday: getHoliday(d) }))
      .filter((entry) => entry.holiday !== null) as {
        date: Date;
        holiday: NonNullable<ReturnType<typeof getHoliday>>;
      }[];
  }, [currentDate]);

  if (holidays.length === 0) return null;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
        }}
      >
        <Sparkles size={12} style={{ color: "var(--accent-warm)" }} />
        <span
          className="text-xs font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          Holidays & Observances
        </span>
      </div>
      <div className="p-3 space-y-1.5">
        {holidays.map(({ date: d, holiday }) => (
          <div key={format(d, "yyyy-MM-dd")} className="flex items-center gap-2.5">
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{
                background:
                  holiday.type === "public"
                    ? "var(--accent-secondary)"
                    : holiday.type === "seasonal"
                    ? "var(--accent-primary)"
                    : "var(--accent-warm)",
              }}
            />
            <span
              className="text-xs font-medium w-6 flex-shrink-0"
              style={{ color: "var(--text-muted)" }}
            >
              {format(d, "d")}
            </span>
            <span className="text-xs flex-1 truncate" style={{ color: "var(--text-secondary)" }}>
              {holiday.name}
            </span>
            <span
              className="text-xs px-1.5 py-0.5 rounded capitalize flex-shrink-0"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--text-muted)",
                fontSize: 9,
              }}
            >
              {holiday.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
