"use client";

import Image from "next/image";
import { useChat } from "@/lib/chatStore";
import type { Message } from "@/lib/types";

export default function MessageBubble({ message }: { message: Message }) {
  const { sendMessage, isLoading } = useChat();
  const isUser = message.role === "user";
  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`group flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      <div className="flex max-w-[85%] items-start gap-2">
        {!isUser && (
          <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground">
            ✦
          </div>
        )}
        <div className="flex flex-col gap-2">
          {message.text && (
            <div
              className={
                isUser
                  ? "rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                  : "rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-2.5 text-sm text-foreground"
              }
            >
              {message.text}
            </div>
          )}

          {message.products?.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-foreground/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground">
                  {product.name}
                </p>
                <p className="text-xs text-muted">${product.price.toFixed(2)}</p>
              </div>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => sendMessage(`Add ${product.name} to my cart`)}
                className="shrink-0 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary disabled:opacity-50"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
      <span className="mt-1 px-8 text-[10px] text-muted opacity-0 transition group-hover:opacity-100">
        {time}
      </span>
    </div>
  );
}
