import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";

import { CopyEmailButton } from "@/components/copy-email-button";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/70 print:hidden">
      <div className="site-container py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Build the next useful thing
            </p>
            <p className="mt-3 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
              Curious about technology, products, and the people they can help.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CopyEmailButton compact />
            <Link href="/contact" className="link-arrow">
              Start a conversation <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Anant Arora. Designed and built with
            intent.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {siteConfig.location}
            </span>
            <Link
              href="/resume"
              className="inline-flex min-h-11 items-center hover:text-foreground"
            >
              Résumé
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
