"use client";

import { useChat } from "@/lib/chatStore";
import type { ChatSession } from "@/lib/types";

export default function SessionListItem({ session }: { session: ChatSession }) {
  const { activeSessionId, selectSession } = useChat();
  const isActive = session.id === activeSessionId;

  return (
    <button
      type="button"
      onClick={() => selectSession(session.id)}
      className={`w-full truncate rounded-lg px-3 py-2 text-left text-sm transition ${
        isActive
          ? "bg-primary/10 text-primary"
          : "text-foreground hover:bg-foreground/5"
      }`}
    >
      {session.title || "New chat"}
    </button>
  );
}
