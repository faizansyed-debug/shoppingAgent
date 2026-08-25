"use client";

import { useChat } from "@/lib/chatStore";

export default function ChatHeader() {
  const { isFullscreen, setFullscreen, closeChat } = useChat();

  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
          ✦
        </div>
        <div>
          <p className="text-sm font-medium leading-tight text-foreground">
            Juno
          </p>
          <p className="flex items-center gap-1 text-[11px] leading-tight text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Online
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 text-muted">
        <button
          type="button"
          aria-label={isFullscreen ? "Minimize" : "Expand"}
          onClick={() => setFullscreen(!isFullscreen)}
          className="rounded-full p-1.5 text-sm transition hover:bg-foreground/5"
        >
          {isFullscreen ? "⤡" : "⤢"}
        </button>
        <button
          type="button"
          aria-label="Close chat"
          onClick={closeChat}
          className="rounded-full p-1.5 text-sm transition hover:bg-foreground/5"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
