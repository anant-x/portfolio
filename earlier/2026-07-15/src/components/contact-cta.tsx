import { Code2, ContactRound, Mail } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { siteConfig } from "@/data/portfolio";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="workbench-contact section-space scroll-mt-20"
    >
      <div className="site-container">
        <div className="workbench-contact-heading">
          <p className="eyebrow">Contact / Open channel</p>
          <h2>Let&apos;s turn a useful idea into something real.</h2>
          <p>
            I&apos;m open to internships, collaborations, and selected freelance
            work. Share the context and what a useful outcome would look like.
          </p>
        </div>
        <div className="workbench-contact-grid">
          <aside>
            <div className="contact-availability">
              <span aria-hidden="true" /> Available for thoughtful opportunities
            </div>
            <p className="project-label">Direct email</p>
            <a className="contact-email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <div className="mt-4">
              <CopyEmailButton compact />
            </div>
            <p className="contact-response">
              Expected response time: usually within 1–2 days.
            </p>
            <div className="contact-social-list">
              <a
                href="https://github.com/anant-x"
                target="_blank"
                rel="noreferrer"
              >
                <Code2 /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/anant-arora-b3aab6269/"
                target="_blank"
                rel="noreferrer"
              >
                <ContactRound /> LinkedIn
              </a>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail /> Email
              </a>
            </div>
          </aside>
          <div>
            <p className="project-label">Send a message</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
