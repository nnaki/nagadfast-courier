'use client';

import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  Zap,
  Phone,
  Download,
  Menu,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { useAppStore, type PublicPage } from '@/lib/store';
import ThemeToggle from './theme-toggle';

/* ===== NAV LINKS CONFIG ===== */
const navLinks: { id: PublicPage; label: string }[] = [
  { id: 'home', label: 'হোম' },
  { id: 'merchant', label: 'মার্চেন্ট' },
  { id: 'pricing', label: 'প্রাইসিং' },
  { id: 'enterprise', label: 'এন্টারপ্রাইজ' },
  { id: 'career', label: 'ক্যারিয়ার' },
  { id: 'blog', label: 'ব্লগ' },
  { id: 'contact', label: 'যোগাযোগ' },
];

/* ===== ANIMATED PULSE DOT ===== */
function PulseDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
    </span>
  );
}

/* ===== TOP BAR ===== */
function TopBar() {
  return (
    <div className="bg-[#1a1a1a] dark:bg-[#050505] border-b border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-9 items-center justify-between text-xs sm:text-sm">
          {/* Left - Hotline */}
          <div className="hidden sm:flex items-center gap-2 text-white/70">
            <Phone className="h-3.5 w-3.5 text-[#F26522]" />
            <a
              href="tel:+8801777020475"
              className="font-medium text-white/90 hover:text-[#F26522] transition-colors"
              dir="ltr"
            >
              +880 1777-020475
            </a>
          </div>

          {/* Center - Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 backdrop-blur-sm"
          >
            <PulseDot />
            <span className="text-emerald-300 font-medium text-xs sm:text-sm tracking-wide">
              সারাদেশ ডেলিভারি চলছে
            </span>
          </motion.div>

          {/* Right - App Download */}
          <a
            href="#download"
            className="flex items-center gap-1.5 text-white/80 hover:text-[#F26522] transition-colors font-medium group"
          >
            <Download className="h-3.5 w-3.5 group-hover:animate-bounce" />
            <span className="hidden sm:inline">অ্যাপ ডাউনলোড</span>
            <span className="sm:hidden text-xs">অ্যাপ</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ===== LOGO COMPONENT ===== */
function Logo() {
  return (
    <div className="flex items-center gap-2.5 group cursor-pointer">
      {/* Orange gradient square with Zap icon */}
      <motion.div
        whileHover={{ scale: 1.05, rotate: -2 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F26522] to-[#C41E3A] shadow-lg shadow-[#F26522]/25"
      >
        <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="white" />
        {/* Subtle shine overlay */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
      </motion.div>

      {/* Brand text */}
      <div className="flex flex-col">
        <span className="text-lg sm:text-xl font-extrabold leading-tight tracking-tight">
          <span style={{ color: '#F26522' }}>নগদ</span><span style={{ color: '#C41E3A' }}>ফাস্ট</span>
        </span>
        <span className="hidden sm:block text-[10px] font-medium leading-none tracking-widest text-[#F26522]/80 uppercase">
          AI Logistics
        </span>
      </div>
    </div>
  );
}

/* ===== DESKTOP NAV LINKS ===== */
function DesktopNavLinks({
  currentPage,
  onNavigate,
}: {
  currentPage: PublicPage;
  onNavigate: (page: PublicPage) => void;
}) {
  return (
    <nav className="hidden lg:flex items-center gap-1" aria-label="প্রধান নেভিগেশন">
      {navLinks.map((link) => {
        const isActive = currentPage === link.id;
        return (
          <motion.button
            key={link.id}
            onClick={() => onNavigate(link.id)}
            whileHover={{ y: -1 }}
            whileTap={{ y: 0 }}
            className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
              isActive
                ? 'text-[#F26522]'
                : 'text-[#4a4a4a] hover:text-[#F26522] dark:text-white/60 dark:hover:text-[#F26522]'
            }`}
          >
            {link.label}
            {/* Active indicator */}
            {isActive && (
              <motion.div
                layoutId="activeNavTab"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-gradient-to-r from-[#F26522] to-[#C41E3A]"
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </motion.button>
        );
      })}
    </nav>
  );
}

/* ===== MOBILE SHEET MENU ===== */
function MobileMenu({
  currentPage,
  onNavigate,
  onLogin,
  onSheetChange,
}: {
  currentPage: PublicPage;
  onNavigate: (page: PublicPage) => void;
  onLogin: () => void;
  onSheetChange: (open: boolean) => void;
}) {
  return (
    <Sheet onOpenChange={onSheetChange}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-10 w-10 rounded-xl hover:bg-[#F26522]/10 lg:hidden"
          aria-label="মেনু খুলুন"
        >
          <Menu className="h-5 w-5 text-[#1a1a1a] dark:text-white" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-[300px] sm:w-[360px] p-0 bg-[#FFFCF7] dark:bg-[#0F0F0F]">
        <SheetHeader className="p-5 pb-3 border-b border-[#e8e0d4] dark:border-white/10">
          <SheetTitle className="flex items-center gap-3 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F26522] to-[#C41E3A]">
              <Zap className="h-5 w-5 text-white" fill="white" />
            </div>
            <span className="text-lg font-extrabold">
              <span style={{ color: '#F26522' }}>নগদ</span><span style={{ color: '#C41E3A' }}>ফাস্ট</span>
            </span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            নেভিগেশন মেনু
          </SheetDescription>
        </SheetHeader>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto py-3 px-3">
          <nav className="flex flex-col gap-0.5" aria-label="মোবাইল নেভিগেশন">
            {navLinks.map((link, index) => {
              const isActive = currentPage === link.id;
              return (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                  onClick={() => {
                    onNavigate(link.id);
                    onSheetChange(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#F26522]/10 text-[#F26522]'
                      : 'text-[#4a4a4a] hover:bg-[#F26522]/5 hover:text-[#F26522] dark:text-white/60 dark:hover:text-[#F26522] dark:hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <div className="h-2 w-2 rounded-full bg-[#F26522]" />
                  )}
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="border-t border-[#e8e0d4] dark:border-white/10 p-4 flex flex-col gap-3">
          <Button
            variant="outline"
            className="w-full rounded-xl h-11 text-sm font-medium border-[#e8e0d4] text-[#4a4a4a] hover:text-[#F26522] hover:border-[#F26522]/30 dark:border-white/10 dark:text-white/70 dark:hover:text-[#F26522] dark:hover:border-[#F26522]/30"
            onClick={() => {
              onLogin();
              onSheetChange(false);
            }}
          >
            লগইন করুন
          </Button>
          <Button
            className="w-full rounded-xl h-11 text-sm font-semibold bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white hover:shadow-lg hover:shadow-[#F26522]/25 transition-all duration-300"
            onClick={() => {
              onSheetChange(false);
            }}
          >
            ফ্রি ট্রায়াল শুরু করুন
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/* ===== MAIN NAVBAR EXPORT ===== */
export default function Navbar() {
  const { currentPage, navigate, setLoginModalOpen, setMobileNavOpen } = useAppStore();
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 10);
  });

  const handleNavigate = (page: PublicPage) => {
    navigate(page);
  };

  const handleLogin = () => {
    setLoginModalOpen(true);
  };

  return (
    <header className="relative z-50 w-full">
      {/* === TOP BAR === */}
      <TopBar />

      {/* === MAIN NAVIGATION === */}
      <motion.nav
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFCF7]/80 dark:bg-[#0F0F0F]/80 backdrop-blur-xl shadow-[0_1px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_20px_rgba(0,0,0,0.3)] border-b border-[#e8e0d4]/50 dark:border-white/5'
            : 'bg-[#FFFCF7] dark:bg-[#0F0F0F] border-b border-[#e8e0d4]/30 dark:border-white/5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => handleNavigate('home')}
              className="cursor-pointer"
            >
              <Logo />
            </motion.div>

            {/* Desktop Nav Links */}
            <div className="flex-1 flex justify-center">
              <DesktopNavLinks
                currentPage={currentPage}
                onNavigate={handleNavigate}
              />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />

              {/* Login Button - Desktop */}
              <Button
                variant="ghost"
                className="hidden sm:inline-flex rounded-xl h-10 px-5 text-sm font-medium text-[#4a4a4a] hover:text-[#F26522] hover:bg-[#F26522]/10 dark:text-white/70 dark:hover:text-[#F26522] dark:hover:bg-white/5 transition-colors"
                onClick={handleLogin}
              >
                লগইন
              </Button>

              {/* CTA Button - Desktop */}
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  className="hidden sm:inline-flex rounded-xl h-10 px-5 text-sm font-semibold bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white border-0 hover:shadow-lg hover:shadow-[#F26522]/25 hover:from-[#F26522] hover:to-[#C41E3A] transition-all duration-300"
                  onClick={() => handleNavigate('demo-booking')}
                >
                  ফ্রি ট্রায়াল
                  <ChevronRight className="h-4 w-4 ml-0.5" />
                </Button>
              </motion.div>

              {/* Mobile Menu */}
              <MobileMenu
                currentPage={currentPage}
                onNavigate={handleNavigate}
                onLogin={handleLogin}
                onSheetChange={setMobileNavOpen}
              />
            </div>
          </div>
        </div>
      </motion.nav>
    </header>
  );
}