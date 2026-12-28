"use client";

import { useEffect } from "react";

export function TraceMotion() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (changes) => {
        for (const { target, isIntersecting } of changes) {
          if (!isIntersecting) continue;
          target.setAttribute("data-entered", "");
          observer.unobserve(target);
        }
      },
      { threshold: 0.05 },
    );
    document
      .querySelectorAll(".viewfinder, .block-art, .ribbons")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
