"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/portfolio";

export function CopyEmailButton({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      toast.success(
        siteConfig.emailIsPlaceholder
          ? "Placeholder email copied — replace it before launch."
          : "Email copied to clipboard.",
      );
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not access the clipboard. Select the email instead.");
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size={compact ? "sm" : "default"}
      onClick={copyEmail}
    >
      {copied ? <Check /> : <Copy />}
      {copied ? "Copied" : "Copy email"}
    </Button>
  );
}
