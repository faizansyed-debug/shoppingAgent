"use client";

import { useChat } from "@/lib/chatStore";

export default function ChatBubbleButton() {
  const { openChat } = useChat();

  return (
    <button
      type="button"
      aria-label="Open shopping agent chat"
      onClick={() => openChat()}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg transition hover:scale-105"
    >
      ✦
    </button>
  );
}
