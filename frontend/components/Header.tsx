"use client";

import Image from "next/image";
import CartDropdown from "./CartDropdown";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/20">
            <Image src="/mainLogo.PNG" alt="Juno logo" fill sizes="36px" className="object-cover" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Juno</span>
        </div>

        <div className="flex items-center gap-2 text-muted">
          <ThemeToggle />
          <CartDropdown />
        </div>
      </div>
    </header>
  );
}
