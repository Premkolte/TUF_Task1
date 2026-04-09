"use client";

import Image from "next/image";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { format } from "date-fns";
import { useCalendarStore } from "@/store/calendarStore";
import { MONTH_IMAGES } from "@/lib/utils";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 1000'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%235b8db8'/%3E%3Cstop offset='50%25' stop-color='%234e7a4c'/%3E%3Cstop offset='100%25' stop-color='%23c94c32'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1600' height='1000' fill='url(%23g)'/%3E%3Ctext x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' font-size='72' fill='white' fill-opacity='0.92' font-family='Georgia, serif'%3EMonthly View%3C/text%3E%3C/svg%3E";

const MONTH_CAPTIONS: Record<number, string> = {
  0: "The silence of winter holds the world",
  1: "Love blooms in the cold of February",
  2: "March whispers: the world is waking",
  3: "April showers bring May flowers",
  4: "May — the earth sings its greenest song",
  5: "June lavender, endless summer dreams",
  6: "July: heat, light, and long evenings",
  7: "August sunflowers chase the fading sun",
  8: "Autumn arrives, painting everything gold",
  9: "October's harvest moon illuminates",
  10: "November mist settles on bare branches",
  11: "December — the year draws its last breath",
};

export function HeroImage() {
  const { currentDate } = useCalendarStore();
  const date = useMemo(() => {
    const parsed = new Date(currentDate);
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  }, [currentDate]);
  const month = date.getMonth();
  const year = date.getFullYear();
  const monthName = format(date, "MMMM");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(
    MONTH_IMAGES[month] || FALLBACK_IMAGE
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const resolveMonthImage = useCallback((monthNumber: number): string => {
    return MONTH_IMAGES[monthNumber] || FALLBACK_IMAGE;
  }, []);

  useEffect(() => {
    const newSrc = resolveMonthImage(month);
    if (newSrc !== currentSrc) {
      setIsTransitioning(true);
      setImageLoaded(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setCurrentSrc(newSrc);
        setIsTransitioning(false);
      }, 300);
    }
  }, [month, currentSrc, resolveMonthImage]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl lg:rounded-3xl"
      style={{
        aspectRatio: "16/10",
        boxShadow: "var(--shadow-xl)",
      }}>
      {/* Skeleton */}
      {!imageLoaded && (
        <div className="absolute inset-0 animate-pulse"
          style={{ background: "var(--bg-elevated)" }} />
      )}

      {/* Image */}
      <Image
        src={currentSrc}
        alt={`${monthName} ${year} scenery`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
        priority
        onLoad={() => setImageLoaded(true)}
        onError={() => {
          if (currentSrc !== FALLBACK_IMAGE) {
            setCurrentSrc(FALLBACK_IMAGE);
            setImageLoaded(true);
            return;
          }
          setImageLoaded(true);
        }}
        className="object-cover"
        style={{
          opacity: imageLoaded && !isTransitioning ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Top decoration strip */}
      <div
        className="absolute top-0 inset-x-0 h-1 opacity-80"
        style={{
          background:
            "linear-gradient(90deg, var(--accent-warm), var(--accent-primary), var(--accent-secondary))",
        }}
      />

      {/* Calendar binding holes */}
      <div className="absolute top-0 inset-x-0 flex justify-center gap-8 -translate-y-0">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-5 h-5 rounded-full border-2 mt-3 -translate-y-1/2"
            style={{
              borderColor: "rgba(255,255,255,0.5)",
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(4px)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3), inset 0 1px rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>

      {/* Month label overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
        <p
          className="text-xs font-mono tracking-[0.25em] uppercase mb-1"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          {year}
        </p>
        <h2
          className="font-display text-3xl lg:text-4xl font-bold leading-none"
          style={{ color: "rgba(255,255,255,0.95)" }}
        >
          {monthName}
        </h2>
        <p
          className="text-sm mt-2 font-light italic"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          {MONTH_CAPTIONS[month]}
        </p>
      </div>
    </div>
  );
}
