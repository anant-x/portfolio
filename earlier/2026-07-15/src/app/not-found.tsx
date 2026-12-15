import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="hero-grid grid min-h-[70svh] place-items-center px-4 py-20 text-center">
      <div className="max-w-xl">
        <div className="mx-auto grid size-12 place-items-center border border-primary/25 bg-primary/10 text-primary">
          <Compass className="size-5" />
        </div>
        <p className="eyebrow mt-7">Error / 404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">
          This route leads somewhere else.
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-7 text-muted-foreground">
          The page may have moved, the project slug may be incomplete, or the
          link has not been published.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft /> Return home
          </Link>
        </Button>
      </div>
    </main>
  );
}
