"use client";

import {
  BriefcaseBusiness,
  Bot,
  Clipboard,
  Code2,
  FileText,
  Info,
  LibraryBig,
  Mail,
  Palette,
  Radio,
  Search,
  Wrench,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/data/portfolio";

const openCommandEvent = "open-portfolio-command-menu";

export function openCommandMenu() {
  window.dispatchEvent(new Event(openCommandEvent));
}

export function CommandMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstButtonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    const handleOpen = () => setOpen(true);
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener(openCommandEvent, handleOpen);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener(openCommandEvent, handleOpen);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      window.requestAnimationFrame(() => firstButtonRef.current?.focus());
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function navigate(href: string) {
    setOpen(false);
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => void;
    };
    if (transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(() => router.push(href));
      return;
    }
    router.push(href);
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(siteConfig.email);
    setOpen(false);
  }

  function openGithub() {
    setOpen(false);
    window.open("https://github.com/anant-x", "_blank", "noopener,noreferrer");
  }

  return (
    <dialog
      ref={dialogRef}
      className="command-dialog"
      aria-labelledby="command-title"
      onClose={() => setOpen(false)}
      onCancel={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div className="command-shell">
        <div className="command-heading">
          <div>
            <Search aria-hidden="true" />
            <div>
              <p id="command-title">Quick navigation</p>
              <span>Choose a destination or action</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command menu"
          >
            <X />
          </button>
        </div>
        <div className="command-list" role="list">
          <button
            ref={firstButtonRef}
            type="button"
            onClick={() => navigate("/projects")}
          >
            <BriefcaseBusiness />
            <span>View projects</span>
            <kbd>W</kbd>
          </button>
          <button type="button" onClick={() => navigate("/#portfolio-agent")}>
            <Bot />
            <span>Ask portfolio agent</span>
            <kbd>Q</kbd>
          </button>
          <button type="button" onClick={() => navigate("/about")}>
            <Info />
            <span>Open About</span>
            <kbd>A</kbd>
          </button>
          <button type="button" onClick={() => navigate("/now")}>
            <Radio />
            <span>Open Now</span>
            <kbd>N</kbd>
          </button>
          <button type="button" onClick={() => navigate("/uses")}>
            <Wrench />
            <span>Open Uses</span>
            <kbd>U</kbd>
          </button>
          <button type="button" onClick={() => navigate("/reading")}>
            <LibraryBig />
            <span>Open Reading</span>
            <kbd>L</kbd>
          </button>
          <button type="button" onClick={() => navigate("/resume")}>
            <FileText />
            <span>Open Résumé</span>
            <kbd>R</kbd>
          </button>
          <button type="button" onClick={() => navigate("/contact")}>
            <Mail />
            <span>Go to Contact</span>
            <kbd>C</kbd>
          </button>
          <button type="button" onClick={copyEmail}>
            <Clipboard />
            <span>Copy email</span>
            <kbd>E</kbd>
          </button>
          <button type="button" onClick={openGithub}>
            <Code2 />
            <span>Open GitHub</span>
            <kbd>G</kbd>
          </button>
          <button
            type="button"
            onClick={() => {
              const palettes = ["midnight", "solar", "cyber"];
              const current = Math.max(
                0,
                palettes.indexOf(theme ?? "midnight"),
              );
              setTheme(palettes[(current + 1) % palettes.length]);
              setOpen(false);
            }}
          >
            <Palette />
            <span>Cycle color palette</span>
            <kbd>T</kbd>
          </button>
        </div>
        <p className="command-footer">
          <span>Navigate with Tab</span>
          <span>Close with Esc</span>
        </p>
      </div>
    </dialog>
  );
}
