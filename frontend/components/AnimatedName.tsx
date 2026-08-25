"use client";

import { useEffect, useRef, useState } from "react";

const NAME = "Furqan Syed";

export default function AnimatedName() {
  const ref = useRef<HTMLSpanElement>(null);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayKey((k) => k + 1);
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} aria-label={NAME} className="text-primary">
      {NAME.split("").map((char, i) => (
        <span
          key={`${playKey}-${i}`}
          aria-hidden="true"
          className="animate-fade-up inline-block"
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          {char === " " ? " " : char}
        </span>
      ))}
    </span>
  );
}
