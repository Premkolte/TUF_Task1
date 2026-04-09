"use client";

import { memo, useCallback } from "react";
import { format, isSameDay, startOfDay, isWithinInterval } from "date-fns";
import { useCalendarStore } from "@/store/calendarStore";
import { CalendarDay, getHoliday, cn } from "@/lib/utils";

interface DayCellProps {
  day: CalendarDay;
}

function DayCellInner({ day }: DayCellProps) {
  const { date, isCurrentMonth, isToday } = day;
  const {
    selectedStart,
    selectedEnd,
    hoverDate,
    handleDayClick,
    setHoverDate,
  } = useCalendarStore();

  const holiday = getHoliday(date);
  const dateStr = format(date, "yyyy-MM-dd");

  // Compute selection state
  const startDate = selectedStart ? new Date(selectedStart) : null;
  const endDate = selectedEnd ? new Date(selectedEnd) : null;
  const hoverDateObj = hoverDate ? new Date(hoverDate) : null;

  const isSelectedStart = startDate ? isSameDay(date, startDate) : false;
  const isSelectedEnd = endDate ? isSameDay(date, endDate) : false;
  const isSelected = isSelectedStart || isSelectedEnd;

  // Range highlighting
  let isInRange = false;
  let isRangeStart = false;
  let isRangeEnd = false;

  if (startDate) {
    const effectiveEnd = endDate || hoverDateObj;
    if (effectiveEnd) {
      const [rangeStart, rangeEnd] =
        startDate <= effectiveEnd
          ? [startDate, effectiveEnd]
          : [effectiveEnd, startDate];

      isInRange = isWithinInterval(startOfDay(date), {
        start: rangeStart,
        end: rangeEnd,
      });
      isRangeStart = isSameDay(date, rangeStart);
      isRangeEnd = isSameDay(date, rangeEnd);
    } else {
      isRangeStart = isSelectedStart;
    }
  }

  const hasRange = !!(startDate && (endDate || hoverDateObj));

  const handleClick = useCallback(() => {
    handleDayClick(date);
  }, [date, handleDayClick]);

  const handleMouseEnter = useCallback(() => {
    if (selectedStart && !selectedEnd) {
      setHoverDate(date);
    }
  }, [date, selectedStart, selectedEnd, setHoverDate]);

  const handleMouseLeave = useCallback(() => {
    setHoverDate(null);
  }, [setHoverDate]);

  const dayNumber = format(date, "d");

  return (
    <div
      role="gridcell"
      aria-label={`${format(date, "EEEE, MMMM d, yyyy")}${holiday ? `, ${holiday.name}` : ""}`}
      aria-selected={isSelected}
      aria-current={isToday ? "date" : undefined}
      tabIndex={0}
      className={cn(
        "relative flex flex-col items-center justify-center",
        "cursor-pointer select-none outline-none",
        "rounded-lg transition-all duration-150",
        !isCurrentMonth && "opacity-30"
      )}
      style={{
        aspectRatio: "1 / 1",
        // Range background
        background: isSelected
          ? "var(--day-selected)"
          : isInRange
          ? "var(--day-range)"
          : "transparent",
        color: isSelected
          ? "var(--day-selected-text)"
          : isToday && !isSelected
          ? "var(--day-today)"
          : "var(--text-primary)",
        borderRadius: isRangeStart && isRangeEnd ? "8px"
          : isRangeStart ? "8px 0 0 8px"
          : isRangeEnd ? "0 8px 8px 0"
          : isInRange ? "0px"
          : "8px",
        transform: isSelected ? "scale(1.05)" : undefined,
        boxShadow: isSelected ? "var(--shadow-md)" : undefined,
        fontWeight: isToday ? 600 : isSelected ? 600 : 400,
      }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {/* Today indicator ring */}
      {isToday && !isSelected && (
        <div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            border: "2px solid var(--day-today)",
            opacity: 0.7,
          }}
        />
      )}

      {/* Day number */}
      <span
        className="text-sm leading-none z-10"
        style={{ fontSize: "clamp(11px, 2vw, 14px)" }}
      >
        {dayNumber}
      </span>

      {/* Holiday dot */}
      {holiday && (
        <div
          className="holiday-dot z-10"
          style={{
            background: isSelected
              ? "rgba(255,255,255,0.8)"
              : holiday.type === "public"
              ? "var(--accent-secondary)"
              : holiday.type === "seasonal"
              ? "var(--accent-primary)"
              : "var(--accent-warm)",
          }}
          title={holiday.name}
        />
      )}

      {/* Hover overlay (only when not selected / in range) */}
      {!isSelected && !isInRange && (
        <div
          className="absolute inset-0 rounded-lg pointer-events-none opacity-0 hover:opacity-100 transition-opacity"
          style={{ background: "var(--day-hover)" }}
        />
      )}
    </div>
  );
}

export const DayCell = memo(DayCellInner);
