import Navbar from '@/components/nagadfast/navbar';
import HeroSection from '@/components/nagadfast/hero-section';
import StatsSection from '@/components/nagadfast/stats-section';
import HowItWorksSection from '@/components/nagadfast/how-it-works';
import MerchantSolutions from '@/components/nagadfast/merchant-solutions';
import EnterpriseSection from '@/components/nagadfast/enterprise-section';
import TestimonialsSection from '@/components/nagadfast/testimonials-section';
import NagadMartSection from '@/components/nagadfast/nagadmart-section';
import CareerSection from '@/components/nagadfast/career-section';
import DeveloperSection from '@/components/nagadfast/developer-section';
import FinalCTASection from '@/components/nagadfast/final-cta';
import Footer from '@/components/nagadfast/footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[oklch(0.99_0.005_85)]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <HowItWorksSection />
        <MerchantSolutions />
        <EnterpriseSection />
        <TestimonialsSection />
        <NagadMartSection />
        <CareerSection />
        <DeveloperSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}