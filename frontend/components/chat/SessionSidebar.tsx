"use client";

import { useChat } from "@/lib/chatStore";
import SessionListItem from "./SessionListItem";

export default function SessionSidebar() {
  const { sessions, newSession } = useChat();

  return (
    <div className="flex w-64 shrink-0 flex-col border-r border-border bg-foreground/[0.03] p-3">
      <button
        type="button"
        onClick={newSession}
        className="mb-3 flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
      >
        + New chat
      </button>
      <div className="flex-1 space-y-1 overflow-y-auto">
        {sessions.map((session) => (
          <SessionListItem key={session.id} session={session} />
        ))}
      </div>
    </div>
  );
}
