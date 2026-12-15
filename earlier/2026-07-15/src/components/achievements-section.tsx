import { AchievementCard } from "@/components/achievement-card";
import { AnimatedStats } from "@/components/animated-stats";
import { SectionHeading } from "@/components/section-heading";
import { achievements } from "@/data/achievements";

export function AchievementsSection() {
  return (
    <section className="section-space">
      <div className="site-container">
        <SectionHeading
          eyebrow="Signals / 05"
          title="Progress across study, building, sport, and strategy."
          description="A few markers that reflect consistency and range—not a finished story."
        />
        <div className="mt-10">
          <AnimatedStats />
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.slice(0, 4).map((achievement) => (
            <AchievementCard
              key={achievement.title}
              achievement={achievement}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
