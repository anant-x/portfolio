import { InterestCard } from "@/components/interest-card";
import { SectionHeading } from "@/components/section-heading";
import { extracurriculars, interests } from "@/data/portfolio";

export function BeyondCode() {
  return (
    <section className="section-space">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Beyond code / 07"
              title="Competition taught me how to keep thinking."
              description="Sport and strategy have shaped the way I work: recover after a mistake, read the situation, stay patient, and make the next decision well."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {extracurriculars.map((item) => (
                <span
                  key={item}
                  className="border border-border/70 bg-card/40 px-3 py-2 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {interests.slice(0, 8).map((interest) => (
              <InterestCard key={interest.name} interest={interest} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
