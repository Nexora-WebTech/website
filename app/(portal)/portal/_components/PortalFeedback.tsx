"use client";

import { useState } from "react";

interface NoteMessage {
  id: string;
  author: string;
  time: string;
  body: string;
  isClient: boolean;
}

const INITIAL_NOTES: NoteMessage[] = [
  {
    id: "note-1",
    author: "Nexora Studio Team",
    time: "Today",
    body: "Cart drawer and glaze variant selector are live on staging. Let us know how the mobile spacing feels.",
    isClient: false,
  },
];

export function PortalFeedback() {
  const [notes, setNotes] = useState<NoteMessage[]>(INITIAL_NOTES);
  const [draft, setDraft] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `note-${Date.now()}`,
        author: "Maya Lin (Client)",
        time: "Just now",
        body: trimmed,
        isClient: true,
      },
    ]);
    setDraft("");
  };

  return (
    <section
      id="feedback"
      className="bg-surface-container-low border border-outline-variant rounded-[28px] p-6 md:p-8 flex flex-col gap-4 paper-card-hover animate-fade-up stagger-3"
    >
      <h2 className="font-headline text-[28px] leading-[34px] font-medium text-on-surface">
        Project Team Notes
      </h2>

      <div className="flex flex-col gap-2">
        {notes.map((note) => (
          <div
            key={note.id}
            className={`p-4 rounded-[16px] border border-outline-variant flex flex-col gap-1 ${
              note.isClient
                ? "bg-soft-lavender text-on-soft-lavender"
                : "bg-surface text-on-surface"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-[12px] leading-4">{note.author}</span>
              <span
                className={`font-label text-[12px] leading-4 ${
                  note.isClient ? "" : "text-on-surface-variant"
                }`}
              >
                {note.time}
              </span>
            </div>
            <p
              className={`font-body text-[14px] leading-5 ${
                note.isClient ? "" : "text-on-surface-variant"
              }`}
            >
              {note.body}
            </p>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 pt-3 border-t border-outline-variant"
      >
        <label
          htmlFor="feedback-input"
          className="font-label text-[12px] leading-4 tracking-[0.06em] uppercase text-on-surface-variant"
        >
          Send feedback or note
        </label>
        <textarea
          id="feedback-input"
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Share feedback on the latest milestone..."
          className="rounded-[16px] border border-outline-variant bg-surface text-on-surface font-body text-[14px] leading-5 px-3 py-2 focus:outline-none focus:border-ink"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span>Post Note to Team</span>
        </button>
      </form>
    </section>
  );
}
