"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-[70svh] place-items-center px-4 py-20 text-center">
      <div className="max-w-lg">
        <TriangleAlert className="mx-auto size-10 text-destructive" />
        <p className="eyebrow mt-6">Unexpected error</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          This part of the site did not load.
        </h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Nothing has been submitted twice. You can safely try the page again.
        </p>
        <Button type="button" onClick={reset} className="mt-7">
          <RotateCcw /> Try again
        </Button>
      </div>
    </main>
  );
}
