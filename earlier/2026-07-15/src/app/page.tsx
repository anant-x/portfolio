import { ContactCta } from "@/components/contact-cta";
import { FeaturedProjects } from "@/components/featured-projects";
import { Hero } from "@/components/hero";
import { HomeIntro } from "@/components/home-intro";
import { NowSection } from "@/components/now-section";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <NowSection />
      <HomeIntro />
      <ContactCta />
    </main>
  );
}
