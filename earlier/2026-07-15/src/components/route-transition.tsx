"use client";

import { usePathname } from "next/navigation";

export function RouteTransition() {
  const pathname = usePathname();
  return (
    <div key={pathname} className="route-transition-line" aria-hidden="true" />
  );
}
