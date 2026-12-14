"use client";

import { heroTaglines } from "@/lib/landing-data";
// import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";
import { useEffect, useLayoutEffect, useState } from "react";

export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, []);

  return mounted;
}

export default function HeroTagline() {
  const mounted = useMounted();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % heroTaglines.length);
        setVisible(true);
      }, 250);
    }, 3000);
    return () => clearInterval(interval);
  });

  return (
    <p
      className={cn(
        "font-sans text-sm leading-[22.1px] text-text-primary transition-opacity duration-250",
        !mounted || visible ? "opacity-100" : "opacity-0",
      )}
    >
      {heroTaglines[index]}
    </p>
  );
}
