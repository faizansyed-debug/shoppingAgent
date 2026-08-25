"use client";

import { useEffect, useRef } from "react";
import { useChat } from "@/lib/chatStore";
import MessageBubble from "./MessageBubble";
import TypingLoader from "./TypingLoader";

export default function MessageList() {
  const { activeSession, isLoading } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);
  const messages = activeSession?.messages ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isLoading]);

  return (
    <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
      {messages.length === 0 && !isLoading && (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-sm text-muted">
          <span className="text-2xl">✦</span>
          <p>Ask me to find products, compare options, or build your cart.</p>
        </div>
      )}

      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isLoading && <TypingLoader />}

      <div ref={bottomRef} />
    </div>
  );
}
