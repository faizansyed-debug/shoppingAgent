"use client";

import Image from "next/image";
import { useChat } from "@/lib/chatStore";
import RotatingHeadline from "./RotatingHeadline";
import Sparkle from "./Sparkle";

export default function Hero() {
  const { openChat } = useChat();

  return (
    <section className="relative mx-4 mt-4 overflow-hidden rounded-3xl sm:mx-6 sm:mt-6 dark:bg-[#092328]">
      <Sparkle className="pointer-events-none absolute left-[18%] top-8 h-4 w-4 text-accent/70 sm:top-10" />
      <Sparkle className="pointer-events-none absolute left-[46%] top-16 h-3 w-3 text-accent/50" />
      <Sparkle className="pointer-events-none absolute bottom-16 left-[52%] h-3.5 w-3.5 text-accent/50" />
      <Sparkle className="pointer-events-none absolute right-[4%] top-1/2 hidden h-3 w-3 text-accent/40 sm:block" />

      <div className="relative grid min-h-[480px] gap-10 px-6 py-16 sm:px-10 sm:py-20 lg:min-h-[600px] lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-16 lg:py-28">
        <div>
          <RotatingHeadline />
          <p className="mt-6 max-w-md text-xl text-muted">
            Your AI shopping agent — ask, compare, and build your cart, all
            in one conversation.
          </p>
          <button
            type="button"
            onClick={() => openChat()}
            className="mt-10 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-black/20 transition hover:brightness-110"
          >
            Chat with Juno
          </button>
        </div>

        <div className="relative mx-auto aspect-[3/2] w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl sm:max-w-xl">
          <Image
            src="/hero-illustration.PNG"
            alt="Juno, your AI shopping agent"
            fill
            sizes="(max-width: 640px) 90vw, 560px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
