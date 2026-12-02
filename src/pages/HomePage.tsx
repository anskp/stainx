import { useEffect } from 'react';
import { BannerSection } from '../components/home/BannerSection';
import { BenefitsSection } from '../components/home/BenefitsSection';
import { ComparisonSection } from '../components/home/ComparisonSection';
import { FaqSection } from '../components/home/FaqSection';
import { FoundersSection } from '../components/home/FoundersSection';
import { HeroSection } from '../components/home/HeroSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { ProductSection } from '../components/home/ProductSection';
import { ProofStrip } from '../components/home/ProofStrip';
import { RoutineSection } from '../components/home/RoutineSection';
import { ScienceSection } from '../components/home/ScienceSection';
import { TimelineSection } from '../components/home/TimelineSection';

export function HomePage() {
  useEffect(() => {
    document.title = 'StainX — Chew before you sip';
  }, []);

  return (
    <>
      <HeroSection />
      <ProofStrip />
      <BenefitsSection />
      <TimelineSection />
      <HowItWorksSection />
      <ScienceSection />
      <RoutineSection />
      <ComparisonSection />
      <ProductSection />
      <BannerSection />
      <FoundersSection />
      <FaqSection />
    </>
  );
}
