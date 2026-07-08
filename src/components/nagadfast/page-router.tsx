'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigation, type PageId } from '@/lib/store';
import DeveloperPage from './pages/DeveloperPage';

export default function PageRouter() {
  const { currentPage } = useNavigation();
  const [mounted, setMounted] = useState(false);
  const [Component, setPageComponent] = useState<React.ComponentType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }, [currentPage]);

  if (!mounted) return null;

  if (currentPage === 'home') {
    return <DeveloperPage />;
  }

  if (Component && currentPage !== 'home') {
    return (
      <motion.div key={currentPage} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3, ease: 'easeInOut' }}>
        <Component />
      </motion.div>
    );
  }

  // Lazy load
  useEffect(() => {
    if (currentPage === 'home' || !mounted) return;

    setIsLoading(true);
    setLoadError(false);

    loadPage(currentPage)
      .then((Comp) => {
        setPageComponent(() => Comp);
        setIsLoading(false);
      })
      .catch(() => {
        console.warn(`Failed to load: ${currentPage}`);
        setLoadError(true);
        setIsLoading(false);
      });
  }, [currentPage, mounted]);

  if (isLoading) return <PageLoader />;
  if (loadError) setPageComponent(() => HomePage);

  return null;
}