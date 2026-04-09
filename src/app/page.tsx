import { WallCalendar } from "@/components/calendar/WallCalendar";

export default function HomePage() {
  return (
    <main className="min-h-screen paper-texture transition-colors duration-300"
      style={{ background: "var(--bg-primary)" }}>
      <WallCalendar />
    </main>
  );
}
