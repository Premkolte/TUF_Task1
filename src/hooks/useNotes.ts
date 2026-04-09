"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { format } from "date-fns";
import { useShallow } from "zustand/react/shallow";
import { useCalendarStore } from "@/store/calendarStore";
import { getMonthNoteKey, getRangeNoteKey } from "@/lib/utils";

export function useNotes() {
  const {
    currentDate,
    selectedStart,
    selectedEnd,
    notes,
    upsertNoteForKey,
    updateNote,
    deleteNote,
    clearNoteForKey,
    clearNotesForMonth,
  } = useCalendarStore(
    useShallow((state) => ({
      currentDate: state.currentDate,
      selectedStart: state.selectedStart,
      selectedEnd: state.selectedEnd,
      notes: state.notes,
      upsertNoteForKey: state.upsertNoteForKey,
      updateNote: state.updateNote,
      deleteNote: state.deleteNote,
      clearNoteForKey: state.clearNoteForKey,
      clearNotesForMonth: state.clearNotesForMonth,
    }))
  );

  const [activeTab, setActiveTab] = useState<"month" | "range">("month");
  const [color, setColor] = useState("#4e7a4c");
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(false);

  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentMonthDate = useMemo(() => new Date(currentDate), [currentDate]);
  const monthKey = useMemo(() => getMonthNoteKey(currentMonthDate), [currentMonthDate]);

  const hasRange = Boolean(selectedStart && selectedEnd);
  const startDate = useMemo(
    () => (selectedStart ? new Date(selectedStart) : null),
    [selectedStart]
  );
  const endDate = useMemo(
    () => (selectedEnd ? new Date(selectedEnd) : null),
    [selectedEnd]
  );

  const rangeKey = useMemo(() => {
    if (!startDate || !endDate) return null;
    return getRangeNoteKey(startDate, endDate);
  }, [startDate, endDate]);

  const monthNote = useMemo(
    () => notes.find((n) => n.dateKey === monthKey),
    [notes, monthKey]
  );

  const rangeNote = useMemo(
    () => (rangeKey ? notes.find((n) => n.dateKey === rangeKey) : null),
    [notes, rangeKey]
  );

  useEffect(() => {
    if (activeTab === "range" && !hasRange) {
      setActiveTab("month");
    }
  }, [activeTab, hasRange]);

  const activeNote = activeTab === "month" ? monthNote : rangeNote;
  const activeKey = activeTab === "month" ? monthKey : rangeKey;

  useEffect(() => {
    setDraft(activeNote?.text || "");
    setColor(activeNote?.color || "#4e7a4c");
  }, [activeNote?.id, activeNote?.text, activeNote?.color, activeTab]);

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const triggerSavedToast = useCallback(() => {
    setSaved(true);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setSaved(false), 1400);
  }, []);

  const persistDraft = useCallback(
    (text: string) => {
      if (!activeKey) return;

      const trimmed = text.trim();
      if (!trimmed) {
        clearNoteForKey(activeKey);
        return;
      }

      upsertNoteForKey(activeKey, text, color);
      triggerSavedToast();
    },
    [activeKey, clearNoteForKey, color, triggerSavedToast, upsertNoteForKey]
  );

  const onDraftChange = useCallback(
    (text: string) => {
      setDraft(text);
      if (!activeKey) return;

      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = setTimeout(() => persistDraft(text), 500);
    },
    [activeKey, persistDraft]
  );

  const saveNow = useCallback(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    persistDraft(draft);
  }, [draft, persistDraft]);

  const deleteActive = useCallback(() => {
    if (!activeNote) return;
    deleteNote(activeNote.id);
    setDraft("");
  }, [activeNote, deleteNote]);

  const onColorChange = useCallback(
    (nextColor: string) => {
      setColor(nextColor);
      if (!activeKey) return;
      if (activeNote) {
        updateNote(activeNote.id, { color: nextColor });
      } else if (draft.trim()) {
        upsertNoteForKey(activeKey, draft, nextColor);
      }
    },
    [activeKey, activeNote, draft, updateNote, upsertNoteForKey]
  );

  const allMonthNotes = useMemo(
    () => notes.filter((n) => n.dateKey.startsWith(format(currentMonthDate, "yyyy-MM"))),
    [notes, currentMonthDate]
  );

  return {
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
    clearMonthNotes: () => clearNotesForMonth(format(currentMonthDate, "yyyy-MM")),
    deleteNote,
  };
}
