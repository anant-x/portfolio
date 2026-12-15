"use client";

import { Command, FileText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { openCommandMenu } from "@/components/command-menu";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { TransitionLink } from "@/components/transition-link";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Work", href: "/projects" },
  { label: "Now", href: "/now" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" },
];

function isActive(pathname: string, href: string) {
  return pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="portfolio-nav sticky top-0 z-40 print:hidden"
    >
      <div className="site-container flex h-16 items-center justify-between gap-4">
        <TransitionLink
          href="/"
          className="nav-identity"
          aria-label="Anant Arora, home"
        >
          <span className="nav-aa">AA</span>
          <span>
            <strong>Anant Arora</strong>
            <small>Full-stack + AI</small>
          </span>
        </TransitionLink>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.map((item) => (
            <TransitionLink
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className="nav-link"
            >
              {item.label}
            </TransitionLink>
          ))}
        </nav>
        <div className="hidden items-center gap-1 lg:flex">
          <Button
            type="button"
            variant="ghost"
            className="command-trigger"
            onClick={openCommandMenu}
          >
            <Command /> Commands <kbd>⌘K</kbd>
          </Button>
          <ThemeToggle />
          <Button asChild variant="outline" className="ml-1">
            <Link href="/resume">
              <FileText /> Résumé
            </Link>
          </Button>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}
