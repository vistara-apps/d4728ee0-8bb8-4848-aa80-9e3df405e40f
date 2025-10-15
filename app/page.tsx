import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { ResumeOptimizer } from '@/components/ResumeOptimizer';
import { EndorsementSection } from '@/components/EndorsementSection';
import { BadgeShowcase } from '@/components/BadgeShowcase';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <ResumeOptimizer />
      <EndorsementSection />
      <BadgeShowcase />
    </main>
  );
}
