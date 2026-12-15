"use client";

import { Code2, Command, FileText, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { openCommandMenu } from "@/components/command-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigation = [
  { label: "Work", href: "/projects" },
  { label: "Now", href: "/now" },
  { label: "Uses", href: "/uses" },
  { label: "Reading", href: "/reading" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/contact" },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-1 lg:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        onClick={openCommandMenu}
        aria-label="Open command menu"
      >
        <Command />
      </Button>
      <ThemeToggle />
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon-lg" aria-label="Open navigation">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent className="w-[min(90vw,24rem)] border-l-border bg-background p-0">
          <SheetHeader className="border-b border-border px-6 py-6 text-left">
            <SheetTitle className="font-mono text-sm tracking-[0.16em]">
              AA / MENU
            </SheetTitle>
            <SheetDescription>
              Work, current interests, tools, and contact.
            </SheetDescription>
          </SheetHeader>
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col px-4 py-4"
          >
            {navigation.map((item, index) => (
              <SheetClose asChild key={item.href}>
                <Link
                  href={item.href}
                  aria-current={
                    pathname.startsWith(item.href) ? "page" : undefined
                  }
                  className="mobile-nav-link"
                >
                  <span>{item.label}</span>
                  <small>0{index + 1}</small>
                </Link>
              </SheetClose>
            ))}
          </nav>
          <div className="mt-auto grid gap-2 border-t border-border p-6">
            <Link href="/resume" className="mobile-secondary-link">
              <FileText /> Résumé
            </Link>
            <a
              href="https://github.com/anant-x"
              target="_blank"
              rel="noreferrer"
              className="mobile-secondary-link"
            >
              <Code2 /> GitHub
            </a>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
