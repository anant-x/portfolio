"use client";

import { MoonStar, Palette, SunMedium, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const activeTheme = mounted ? (theme ?? "midnight") : "midnight";
  const palettes = ["midnight", "solar", "cyber"] as const;
  const nextTheme =
    palettes[
      (palettes.indexOf(activeTheme as (typeof palettes)[number]) + 1) %
        palettes.length
    ];
  const Icon =
    activeTheme === "solar"
      ? SunMedium
      : activeTheme === "cyber"
        ? Zap
        : MoonStar;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label={`Palette: ${activeTheme}. Switch to ${nextTheme}`}
      title={`Palette: ${activeTheme}`}
      onClick={() => setTheme(nextTheme)}
      className="palette-toggle text-muted-foreground hover:text-foreground"
    >
      {mounted ? <Icon /> : <Palette />}
      <span className="sr-only">{activeTheme}</span>
    </Button>
  );
}
