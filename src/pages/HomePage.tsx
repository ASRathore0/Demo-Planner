import React, { useEffect } from 'react';
import { AboutSection } from '../components/AboutSection';
import { EnquirySection } from '../components/EnquirySection';
import { HeroSection } from '../components/HeroSection';
import { InstagramSection } from '../components/InstagramSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { ProcessSection } from '../components/ProcessSection';
import { ServicesSection } from '../components/ServicesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title =
      'Lucknow Wedding Planner | Grand Wedding Entries, Palki, Fireworks & Luxury Decor';
  }, []);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <InstagramSection />
      <TestimonialsSection />
      <EnquirySection />
    </main>
  );
};
