'use client';

import { useEffect } from 'react';
import { useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore, type PublicPage } from '@/lib/store';
import { lazy, Suspense } from 'react';

const HomePage = lazy(() => import('./pages/HomePage'));
const MerchantPage = lazy(() => import('./pages/MerchantPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const EnterprisePage = lazy(() => import('./pages/EnterprisePage'));
const CareerPage = lazy(() => import('./pages/CareerPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const DeveloperPage = lazy(() => import('./pages/DeveloperPage'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));
const InvestorPage = lazy(() => import('./pages/InvestorPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CoveragePage = lazy(() => import('./pages/CoveragePage'));
const DemoBookingPage = lazy(() => import('./pages/DemoBookingPage'));

const pageComponents: Record<PublicPage, React.LazyExoticComponent<React.ComponentType>> = {
  home: HomePage,
  merchant: MerchantPage,
  pricing: PricingPage,
  enterprise: EnterprisePage,
  career: CareerPage,
  blog: BlogPage,
  developer: DeveloperPage,
  calculator: CalculatorPage,
  investor: InvestorPage,
  contact: ContactPage,
  about: AboutPage,
  coverage: CoveragePage,
  'demo-booking': DemoBookingPage,
};

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-4 border-muted" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#F26522] animate-spin" />
        </div>
        <p className="text-sm text-muted-foreground font-medium">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function useHydrated() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export default function PageRouter() {
  const { currentPage, viewMode } = useAppStore();
  const mounted = useHydrated();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentPage]);

  if (!mounted || viewMode !== 'public') return null;

  const LazyComponent = pageComponents[currentPage];

  if (!LazyComponent) return <PageLoader />;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPage}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      >
        <Suspense fallback={<PageLoader />}>
          <LazyComponent />
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}