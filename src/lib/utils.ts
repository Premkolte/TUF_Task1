import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  getDay,
} from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  dayOfWeek: number;
}

export function buildCalendarDays(currentDate: Date): CalendarDay[] {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  return eachDayOfInterval({ start: calStart, end: calEnd }).map((date) => ({
    date,
    isCurrentMonth: isSameMonth(date, currentDate),
    isToday: isToday(date),
    dayOfWeek: getDay(date),
  }));
}

export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const WEEKDAY_LABELS_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

export const MONTH_IMAGES: Record<number, string> = {
  0: "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=800&q=80", // Jan - winter forest
  1: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=80", // Feb - pink flowers
  2: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80", // Mar - spring
  3: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", // Apr - spring tulips
  4: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&q=80", // May - green meadow
  5: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", // Jun - lavender
  6: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80", // Jul - summer coast
  7: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=80", // Aug - sunflowers
  8: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80", // Sep - autumn
  9: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80", // Oct - pumpkins
  10: "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=800&q=80", // Nov - misty forest
  11: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80", // Dec - snow
};

export const HOLIDAYS_2025: Record<string, { name: string; type: "public" | "observance" | "seasonal" }> = {
  "2025-01-01": { name: "New Year's Day", type: "public" },
  "2025-01-20": { name: "MLK Day", type: "public" },
  "2025-02-14": { name: "Valentine's Day", type: "observance" },
  "2025-02-17": { name: "Presidents' Day", type: "public" },
  "2025-03-20": { name: "Spring Equinox", type: "seasonal" },
  "2025-04-18": { name: "Good Friday", type: "observance" },
  "2025-04-20": { name: "Easter", type: "observance" },
  "2025-05-26": { name: "Memorial Day", type: "public" },
  "2025-06-19": { name: "Juneteenth", type: "public" },
  "2025-06-21": { name: "Summer Solstice", type: "seasonal" },
  "2025-07-04": { name: "Independence Day", type: "public" },
  "2025-09-01": { name: "Labor Day", type: "public" },
  "2025-09-23": { name: "Autumn Equinox", type: "seasonal" },
  "2025-10-31": { name: "Halloween", type: "observance" },
  "2025-11-11": { name: "Veterans Day", type: "public" },
  "2025-11-27": { name: "Thanksgiving", type: "public" },
  "2025-12-21": { name: "Winter Solstice", type: "seasonal" },
  "2025-12-25": { name: "Christmas", type: "public" },
  "2025-12-31": { name: "New Year's Eve", type: "observance" },
  // 2026
  "2026-01-01": { name: "New Year's Day", type: "public" },
  "2026-01-19": { name: "MLK Day", type: "public" },
  "2026-02-14": { name: "Valentine's Day", type: "observance" },
  "2026-02-16": { name: "Presidents' Day", type: "public" },
  "2026-03-20": { name: "Spring Equinox", type: "seasonal" },
  "2026-04-03": { name: "Good Friday", type: "observance" },
  "2026-04-05": { name: "Easter", type: "observance" },
  "2026-05-25": { name: "Memorial Day", type: "public" },
  "2026-06-19": { name: "Juneteenth", type: "public" },
  "2026-06-21": { name: "Summer Solstice", type: "seasonal" },
  "2026-07-04": { name: "Independence Day", type: "public" },
  "2026-09-07": { name: "Labor Day", type: "public" },
  "2026-10-31": { name: "Halloween", type: "observance" },
  "2026-11-11": { name: "Veterans Day", type: "public" },
  "2026-11-26": { name: "Thanksgiving", type: "public" },
  "2026-12-25": { name: "Christmas", type: "public" },
  "2026-12-31": { name: "New Year's Eve", type: "observance" },
};

export function getHoliday(date: Date) {
  const key = format(date, "yyyy-MM-dd");
  return HOLIDAYS_2025[key] || null;
}

export function getMonthNoteKey(date: Date): string {
  return format(date, "yyyy-MM");
}

export function getRangeNoteKey(start: Date, end: Date): string {
  const s = format(start, "yyyy-MM-dd");
  const e = format(end, "yyyy-MM-dd");
  return `${s}:${e}`;
}

export function formatRangeDisplay(start: Date, end: Date | null): string {
  if (!end || isSameDay(start, end)) {
    return format(start, "MMMM d, yyyy");
  }
  if (format(start, "yyyy-MM") === format(end, "yyyy-MM")) {
    return `${format(start, "MMMM d")} – ${format(end, "d, yyyy")}`;
  }
  return `${format(start, "MMM d")} – ${format(end, "MMM d, yyyy")}`;
}
