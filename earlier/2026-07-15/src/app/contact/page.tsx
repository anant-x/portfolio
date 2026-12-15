import type { Metadata } from "next";
import { Clock3, Code2, ContactRound, Mail, MapPin } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/data/portfolio";
import { socialLinks } from "@/data/socials";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Anant Arora about internships, freelance projects, collaborations, university communities, or product ideas.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

const iconMap = { github: Code2, linkedin: ContactRound, mail: Mail };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Open channel"
        title="Good conversations often become useful work."
        description="If you are working on an internship opportunity, university community, freelance project, early product, or technically ambitious idea, I would be glad to hear the context."
        aside={
          <div className="inline-flex items-center gap-2 border border-primary/25 bg-primary/8 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-primary">
            <span className="size-2 rounded-full bg-primary" /> Available for
            conversations
          </div>
        }
      />
      <main className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
          <aside>
            <p className="eyebrow">Contact details</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 block break-all text-xl font-semibold tracking-tight hover:text-primary"
            >
              {siteConfig.email}
            </a>
            <div className="mt-4">
              <CopyEmailButton compact />
            </div>
            <dl className="mt-10 space-y-5 border-t border-border/70 pt-7 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 text-primary" />
                <div>
                  <dt className="font-semibold">Location</dt>
                  <dd className="mt-1 text-muted-foreground">India</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 size-4 text-primary" />
                <div>
                  <dt className="font-semibold">Availability</dt>
                  <dd className="mt-1 leading-6 text-muted-foreground">
                    {siteConfig.availability}
                  </dd>
                </div>
              </div>
            </dl>
            <div className="mt-10 space-y-2">
              {socialLinks
                .filter((social) => social.icon !== "mail")
                .map((social) => {
                  const Icon = iconMap[social.icon];
                  return social.url ? (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border-b border-border/60 py-3 text-sm transition-colors hover:text-primary"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="size-4" />
                        {social.label}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {social.handle}
                      </span>
                    </a>
                  ) : null;
                })}
            </div>
          </aside>
          <div>
            <div className="mb-6">
              <p className="eyebrow">Send a message</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Tell me what you are thinking.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                A clear subject, a little context, and the outcome you have in
                mind are more than enough to begin.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </main>
    </>
  );
}
