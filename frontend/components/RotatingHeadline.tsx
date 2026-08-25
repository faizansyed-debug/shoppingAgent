"use client";

import { useEffect, useState } from "react";

const WORDS = ["smarter", "faster", "effortlessly"];

export default function RotatingHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % WORDS.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
      Shop{" "}
      <span key={index} className="rotating-word inline-block text-primary">
        {WORDS[index]}
      </span>
      <br />
      with Juno
    </h1>
  );
}
