"use client";

import { useChat } from "@/lib/chatStore";
import AnimatedName from "./AnimatedName";

export default function ChatPreviewSection() {
  const { openChat } = useChat();

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-2 lg:items-center">
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            ✦
          </div>
          <div>
            <p className="text-sm font-medium leading-tight text-foreground">Juno</p>
            <p className="flex items-center gap-1 text-[11px] leading-tight text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Online
            </p>
          </div>
        </div>

        <div className="space-y-3 px-4 py-5">
          <div className="max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-2.5 text-sm text-foreground">
            Hi! I&apos;m Juno. What are you shopping for today?
          </div>
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
            Looking for wireless headphones under $150
          </div>
          <div className="max-w-[80%] rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-2.5 text-sm text-foreground">
            Found a few great options — want me to compare them?
          </div>
        </div>

        <div className="border-t border-border p-3">
          <button
            type="button"
            onClick={() => openChat()}
            className="w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Try it now
          </button>
        </div>
      </div>

      <div className="text-center lg:text-right">
        <p className="inline-block text-2xl font-bold tracking-tight text-[#12544F] dark:text-accent sm:text-3xl">
          Made by <AnimatedName />
        </p>
      </div>
    </section>
  );
}
