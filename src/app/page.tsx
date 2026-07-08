'use client';

import Navbar from '@/components/nagadfast/navbar';
import PageRouter from '@/components/nagadfast/page-router';
import Footer from '@/components/nagadfast/footer';
import LoginModal from '@/components/nagadfast/login-modal';
import PortalLayout from '@/components/nagadfast/portals/PortalLayout';
import { useAppStore } from '@/lib/store';

export default function Home() {
  const { viewMode, loginModalOpen, setLoginModalOpen } = useAppStore();

  if (viewMode === 'portal') {
    return <PortalLayout />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <PageRouter />
      </main>
      <Footer />
      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
    </div>
  );
}