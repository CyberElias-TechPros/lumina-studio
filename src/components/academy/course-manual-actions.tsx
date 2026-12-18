"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Printer } from "lucide-react";

function setSessionsOpen(open: boolean) {
  document
    .querySelectorAll<HTMLDetailsElement>(".course-manual details.manual-session")
    .forEach((chapter) => {
      chapter.open = open;
    });
}

export function CourseManualActions() {
  const [message, setMessage] = useState("");
  return (
    <div
      className="cea-no-print mt-6 flex flex-wrap items-center gap-2.5"
      aria-label="Manual actions"
    >
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Printer className="size-4" aria-hidden="true" /> Print / Save as PDF
      </button>
      <button
        type="button"
        onClick={() => {
          setSessionsOpen(true);
          setMessage("All session chapters opened.");
        }}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm font-medium transition-colors hover:bg-muted"
      >
        <ChevronDown className="size-4" aria-hidden="true" /> Open all sessions
      </button>
      <button
        type="button"
        onClick={() => {
          setSessionsOpen(false);
          setMessage("Session chapters closed.");
        }}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-foreground/15 px-4 text-sm font-medium transition-colors hover:bg-muted"
      >
        <ChevronUp className="size-4" aria-hidden="true" /> Close all sessions
      </button>
      <span className="text-muted-foreground text-xs" role="status" aria-live="polite">
        {message}
      </span>
      <p className="text-muted-foreground basis-full text-xs leading-relaxed">
        In the print dialog choose <strong>Save as PDF</strong> to keep a copy. The printed version
        expands every session chapter automatically.
      </p>
    </div>
  );
}
