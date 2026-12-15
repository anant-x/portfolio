import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { LocalTime } from "@/components/local-time";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="living-footer print:hidden">
      <div className="site-container">
        <div className="living-footer-top">
          <div>
            <span className="nav-aa">AA</span>
            <p>
              A calm record of products, questions, and the work in progress.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/projects">Work</Link>
            <Link href="/now">Now</Link>
            <Link href="/uses">Uses</Link>
            <Link href="/reading">Reading</Link>
            <Link href="/about">About</Link>
            <Link href="/notes">Notes</Link>
            <Link href="/resume">Résumé</Link>
            <a href={`mailto:${siteConfig.email}`}>
              Email <ArrowUpRight />
            </a>
          </nav>
        </div>
        <div className="living-footer-bottom">
          <p>
            © {new Date().getFullYear()} Anant Arora. Designed and built with
            intent.{" "}
            <span title="A familiar sequence may open the lab.">↑ ↑ ↓ ↓</span>
          </p>
          <LocalTime />
        </div>
      </div>
    </footer>
  );
}
