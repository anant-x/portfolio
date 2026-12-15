import { GraduationCap } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section className="section-space border-y border-border/65 bg-muted/20">
      <div className="site-container grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
        <SectionHeading
          eyebrow="Education / 06"
          title="The next chapter is built on strong foundations."
          description="Formal study and independent building reinforce each other: theory sharpens the questions, while products expose what I still need to learn."
        />
        <ol className="space-y-4">
          {education.map((item, index) => (
            <li
              key={item.institution}
              className="grid gap-4 border border-border/70 bg-card/50 p-5 sm:grid-cols-[3rem_1fr] sm:p-6"
            >
              <div className="grid size-10 place-items-center border border-primary/20 bg-primary/10 text-primary">
                <GraduationCap className="size-4" />
              </div>
              <div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm text-foreground/80">
                      {item.programme}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-primary">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
                <span className="mt-4 block font-mono text-[10px] text-muted-foreground/60">
                  0{index + 1}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
