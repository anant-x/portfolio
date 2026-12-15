"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const konami = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function EasterEgg() {
  const router = useRouter();

  useEffect(() => {
    let cursor = 0;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.target as Element | null)?.closest(
          "input, textarea, select, [contenteditable='true']",
        )
      ) {
        cursor = 0;
        return;
      }
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      cursor = key === konami[cursor] ? cursor + 1 : key === konami[0] ? 1 : 0;
      if (cursor !== konami.length) return;
      cursor = 0;
      document.documentElement.dataset.labUnlocked = "true";
      router.push("/lab?unlocked=1");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return null;
}
