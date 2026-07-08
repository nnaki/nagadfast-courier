'use client';

import HeroSection from '@/components/nagadfast/hero-section';
import TrackSection from '@/components/nagadfast/track-section';
import ServicesSection from '@/components/nagadfast/services-section';
import HowItWorksSection from '@/components/nagadfast/how-it-works-section';
import CoverageSection from '@/components/nagadfast/coverage-section';
import TestimonialsSection from '@/components/nagadfast/testimonials-section';
import AppDownloadSection from '@/components/nagadfast/app-download-section';
import StatsSection from '@/components/nagadfast/stats-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrackSection />
      <StatsSection />
      <ServicesSection />
      <HowItWorksSection />
      <CoverageSection />
      <TestimonialsSection />
      <AppDownloadSection />
    </>
  );
}