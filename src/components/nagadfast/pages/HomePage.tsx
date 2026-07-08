'use client';

import HeroSection from '@/components/nagadfast/hero-section';
import TrackSection from '@/components/nagadfast/track-section';
import PortalCards from '@/components/nagadfast/portal-cards';
import ServicesSection from '@/components/nagadfast/services-section';
import HowItWorksSection from '@/components/nagadfast/how-it-works-section';
import CoverageSection from '@/components/nagadfast/coverage-section';
import TestimonialsSection from '@/components/nagadfast/testimonials-section';
import AppDownloadSection from '@/components/nagadfast/app-download-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrackSection />
      <PortalCards />
      <ServicesSection />
      <HowItWorksSection />
      <CoverageSection />
      <TestimonialsSection />
      <AppDownloadSection />
    </>
  );
}