"use client";

import { format } from "date-fns";
import {
  StickyNote,
  Trash2,
  Plus,
  Check,
  Calendar,
  CalendarRange,
  BellRing,
  Eraser,
} from "lucide-react";
import { Note } from "@/store/calendarStore";
import { formatRangeDisplay } from "@/lib/utils";
import { useNotes } from "@/hooks/useNotes";

const NOTE_COLORS = [
  { label: "Sage", value: "#4e7a4c" },
  { label: "Terracotta", value: "#c94c32" },
  { label: "Gold", value: "#d4b97c" },
  { label: "Ink", value: "#534d43" },
  { label: "Sky", value: "#5b8db8" },
];

export function NotesPanel() {
  const {
    currentMonthDate,
    activeTab,
    setActiveTab,
    hasRange,
    startDate,
    endDate,
    draft,
    saved,
    color,
    activeNote,
    allMonthNotes,
    onDraftChange,
    saveNow,
    deleteActive,
    onColorChange,
    clearMonthNotes,
    deleteNote,
  } = useNotes();

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        boxShadow: "var(--shadow-md)",
        minHeight: 280,
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-secondary)",
        }}
      >
        <StickyNote size={14} style={{ color: "var(--accent-primary)" }} />
        <span
          className="font-medium text-sm"
          style={{ color: "var(--text-primary)" }}
        >
          Notes
        </span>
        <div className="flex-1" />
        {saved && (
          <span
            className="text-xs flex items-center gap-1 animate-fade-in"
            style={{ color: "var(--accent-primary)" }}
          >
            <Check size={10} /> Saved
          </span>
        )}
      </div>

      {saved && (
        <div
          role="status"
          aria-live="polite"
          className="mx-3 mt-2 rounded-lg px-2 py-1.5 text-xs flex items-center gap-1.5"
          style={{
            background: "var(--day-range)",
            color: "var(--text-secondary)",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <BellRing size={11} style={{ color: "var(--accent-primary)" }} />
          Note saved locally
        </div>
      )}

      {/* Tabs */}
      <div
        className="flex gap-1 p-2"
        style={{ borderBottom: "1px solid var(--border-subtle)" }}
      >
        <TabButton
          active={activeTab === "month"}
          onClick={() => setActiveTab("month")}
          icon={<Calendar size={11} />}
          label={format(currentMonthDate, "MMMM")}
        />
        {hasRange && startDate && endDate && (
          <TabButton
            active={activeTab === "range"}
            onClick={() => setActiveTab("range")}
            icon={<CalendarRange size={11} />}
            label={formatRangeDisplay(startDate, endDate)}
          />
        )}
        {!hasRange && (
          <div
            className="flex items-center gap-1 px-2 py-1 text-xs italic"
            style={{ color: "var(--text-muted)" }}
          >
            <CalendarRange size={10} />
            Select a range to add notes
          </div>
        )}
      </div>

      {/* Color picker */}
      <div className="flex items-center gap-2 px-3 pt-2 pb-1">
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          Tag:
        </span>
        <div className="flex gap-1">
          {NOTE_COLORS.map((c) => (
            <button
              key={c.value}
              title={c.label}
              onClick={() => onColorChange(c.value)}
              aria-label={`Set note color to ${c.label}`}
              className="w-4 h-4 rounded-full transition-transform hover:scale-125"
              style={{
                background: c.value,
                transform: color === c.value ? "scale(1.3)" : undefined,
                boxShadow:
                  color === c.value
                    ? `0 0 0 2px var(--bg-card), 0 0 0 4px ${c.value}40`
                    : undefined,
              }}
            />
          ))}
        </div>
      </div>

      {/* Textarea */}
      <div className="flex-1 flex flex-col p-3 gap-2">
        <div className="relative flex-1">
          {activeNote?.color && (
            <div
              className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
              style={{ background: activeNote.color || color }}
            />
          )}
          <textarea
            value={draft}
            onChange={(e) => onDraftChange(e.target.value)}
            placeholder={
              activeTab === "month"
                ? `Notes for ${format(currentMonthDate, "MMMM yyyy")}...`
                : `Notes for this date range…`
            }
            className="notes-textarea w-full rounded-lg px-3 py-2.5 text-sm transition-all duration-150 resize-none outline-none"
            style={{
              background: "var(--bg-secondary)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              minHeight: 100,
              paddingLeft: activeNote?.color ? "12px" : undefined,
              fontFamily: "'DM Sans', system-ui, sans-serif",
              lineHeight: 1.6,
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--accent-primary)";
              e.currentTarget.style.boxShadow = `0 0 0 3px var(--day-range)`;
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--border-subtle)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 justify-between">
          <span
            className="text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            {draft.length} chars
            {activeNote?.updatedAt && (
              <> · {format(new Date(activeNote.updatedAt), "MMM d, h:mm a")}</>
            )}
          </span>
          <div className="flex gap-2">
            {activeNote && (
              <button
                onClick={deleteActive}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all hover:scale-105"
                style={{
                  color: "var(--accent-secondary)",
                  background: "transparent",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <Trash2 size={10} />
                Delete
              </button>
            )}
            <button
              onClick={saveNow}
              disabled={!draft.trim()}
              className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: "var(--accent-primary)",
                color: "var(--day-selected-text)",
              }}
            >
              <Plus size={10} />
              {activeNote ? "Update" : "Save"}
            </button>
          </div>
        </div>
      </div>

      {/* Notes list */}
      <div
        className="border-t px-3 py-3 space-y-1.5"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="flex items-center justify-between mb-2">
          <p
            className="text-xs font-medium"
            style={{ color: "var(--text-muted)" }}
          >
            All notes this month
          </p>
          {allMonthNotes.length > 0 && (
            <button
              onClick={clearMonthNotes}
              className="text-xs flex items-center gap-1 px-1.5 py-0.5 rounded"
              style={{
                color: "var(--accent-secondary)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              <Eraser size={10} /> Clear all
            </button>
          )}
        </div>

        {allMonthNotes.length === 0 && (
          <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>
            No notes for this month yet. Start typing above to create one.
          </p>
        )}

        {allMonthNotes.map((note) => (
          <NotePreview key={note.id} note={note} onDelete={deleteNote} />
        ))}
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 max-w-[160px] truncate"
      style={{
        background: active ? "var(--accent-primary)" : "var(--bg-elevated)",
        color: active ? "var(--day-selected-text)" : "var(--text-secondary)",
        border: `1px solid ${active ? "transparent" : "var(--border-subtle)"}`,
      }}
    >
      {icon}
      <span className="truncate">{label}</span>
    </button>
  );
}

function NotePreview({
  note,
  onDelete,
}: {
  note: Note;
  onDelete: (id: string) => void;
}) {
  const isRange = note.dateKey.includes(":");
  const [startStr, endStr] = isRange ? note.dateKey.split(":") : [null, null];
  const label = isRange
    ? `${format(new Date(startStr!), "MMM d")} – ${format(new Date(endStr!), "MMM d")}`
    : format(new Date(note.dateKey + "-01"), "MMMM yyyy");

  return (
    <div
      className="flex items-start gap-2 p-2 rounded-lg group"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div
        className="w-0.5 self-stretch rounded-full mt-0.5 flex-shrink-0"
        style={{ background: note.color || "var(--accent-warm)" }}
      />
      <div className="flex-1 min-w-0">
        <p
          className="text-xs font-medium mb-0.5 truncate"
          style={{ color: "var(--text-muted)" }}
        >
          {label}
        </p>
        <p
          className="text-xs line-clamp-2 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {note.text}
        </p>
      </div>
      <button
        onClick={() => onDelete(note.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
        style={{ color: "var(--text-muted)" }}
        aria-label="Delete note"
      >
        <Trash2 size={10} />
      </button>
    </div>
  );
}
