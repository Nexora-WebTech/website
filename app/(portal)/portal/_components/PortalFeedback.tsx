"use client";

import { useState } from "react";

export interface NoteMessage {
  id: string;
  author: string;
  time: string;
  body: string;
  isClient: boolean;
}

export function PortalFeedback({
  projectId,
  clientName,
  initialNotes,
}: {
  projectId: string;
  clientName: string;
  initialNotes: NoteMessage[];
}) {
  const [notes, setNotes] = useState<NoteMessage[]>(initialNotes);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/portal/messages", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ projectId, body: trimmed }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const saved = (await res.json()) as { id: string };
      setNotes((prev) => [
        ...prev,
        { id: saved.id, author: `${clientName} (Client)`, time: "Just now", body: trimmed, isClient: true },
      ]);
      setDraft("");
    } catch {
      setError("Couldn't send your note. Please try again.");
    } finally {
      setSending(false);
    }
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
        {error && (
          <p role="alert" className="font-body text-[14px] leading-5 text-on-surface-variant">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-[14px] leading-5 font-semibold border border-primary transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span>Post Note to Team</span>
        </button>
      </form>
    </section>
  );
}
