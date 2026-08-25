"use client";

import Image from "next/image";
import { useChat } from "@/lib/chatStore";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const { openChat } = useChat();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition hover:shadow-md">
      <div className="relative aspect-square w-full bg-foreground/5">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs uppercase tracking-wide text-muted">
          {product.category}
        </span>
        <h3 className="text-sm font-medium text-foreground">{product.name}</h3>
        <p className="text-sm font-semibold text-foreground">
          ${product.price.toFixed(2)}
        </p>
        <button
          type="button"
          onClick={() => openChat(`Tell me about ${product.name}`)}
          className="mt-3 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary"
        >
          Ask agent
        </button>
      </div>
    </div>
  );
}
