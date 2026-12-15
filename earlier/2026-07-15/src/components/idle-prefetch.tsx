"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function IdlePrefetch() {
  const router = useRouter();

  useEffect(() => {
    const prefetch = () =>
      ["/now", "/uses", "/reading"].forEach((path) => router.prefetch(path));
    const idleWindow = window as typeof window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    if (idleWindow.requestIdleCallback) {
      const handle = idleWindow.requestIdleCallback(prefetch, {
        timeout: 1800,
      });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }
    const handle = window.setTimeout(prefetch, 400);
    return () => window.clearTimeout(handle);
  }, [router]);

  return null;
}
