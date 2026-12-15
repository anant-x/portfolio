import { Code2, ContactRound, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { socialLinks } from "@/data/socials";

const iconMap = {
  github: Code2,
  linkedin: ContactRound,
  mail: Mail,
};

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="Social links"
    >
      {socialLinks.map((social) => {
        const Icon = iconMap[social.icon];
        if (!social.url) {
          return (
            <Button
              key={social.label}
              variant="outline"
              size={compact ? "icon-lg" : "default"}
              disabled
              title={`${social.label} coming soon`}
              aria-label={`${social.label} coming soon`}
              className="bg-card/55"
            >
              <Icon />
              {!compact ? <span>{social.label} · soon</span> : null}
            </Button>
          );
        }

        return (
          <Button
            key={social.label}
            asChild
            variant="outline"
            size={compact ? "icon-lg" : "default"}
          >
            <a
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
            >
              <Icon />
              {!compact ? <span>{social.label}</span> : null}
            </a>
          </Button>
        );
      })}
    </div>
  );
}
