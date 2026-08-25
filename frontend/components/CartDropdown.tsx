"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useChat } from "@/lib/chatStore";
import CartIcon from "./CartIcon";

export default function CartDropdown() {
  const { cart } = useChat();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const items = cart?.items ?? [];
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Cart"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((o) => !o)}
        className="relative rounded-full p-2 text-muted transition hover:bg-foreground/5"
      >
        <CartIcon className="h-5 w-5" />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            {count}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-medium text-foreground">Your cart</p>
          </div>

          {items.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-muted">
              Your cart is empty — ask Juno to add something.
            </p>
          ) : (
            <div className="max-h-80 space-y-3 overflow-y-auto px-4 py-3">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3">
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
                    <p className="truncate text-sm font-medium text-foreground">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted">
                      Qty {quantity} · ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {items.length > 0 && (
            <div className="flex items-center justify-between border-t border-border px-4 py-3">
              <span className="text-sm text-muted">Total</span>
              <span className="text-sm font-semibold text-foreground">
                ${cart?.total.toFixed(2)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
