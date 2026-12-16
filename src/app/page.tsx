import { CaseStudiesSection } from '@/components/case-studies-section';
import { ConsultingAndContact } from '@/components/consulting-and-contact';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/hero-section';
import { Navbar } from '@/components/navbar';
import { SkillsAndTimeline } from '@/components/skills-and-timeline';
import { ValuePillars } from '@/components/value-pillars';

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ValuePillars />
        <CaseStudiesSection />
        <SkillsAndTimeline />
        <ConsultingAndContact />
      </main>
      <Footer />
    </div>
  );
}
