"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@/lib/chatStore";

export default function ChatInput() {
  const { sendMessage, isLoading, prefill, consumePrefill } = useChat();
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (prefill) {
      // Syncing local input value from an external "quick action" trigger (e.g. product card's Ask agent button).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValue(prefill);
      consumePrefill();
      inputRef.current?.focus();
    }
  }, [prefill, consumePrefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || isLoading) return;
    sendMessage(value);
    setValue("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 border-t border-border p-3"
    >
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask about products, prices, or your cart…"
        disabled={isLoading}
        className="flex-1 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground outline-none focus:border-primary disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={isLoading || !value.trim()}
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition disabled:opacity-50"
        aria-label="Send message"
      >
        {isLoading ? (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : (
          "→"
        )}
      </button>
    </form>
  );
}
