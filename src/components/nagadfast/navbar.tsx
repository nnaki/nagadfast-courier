'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import {
  Menu,
  X,
  ChevronRight,
  Zap,
  Truck,
  Store,
  Box,
  Code2,
  ArrowRight,
} from 'lucide-react';

const navLinks = [
  { label: 'Merchant Solutions', href: '#merchant-solutions', icon: Store },
  { label: 'Enterprise', href: '#enterprise', icon: Box },
  { label: 'NagadMart', href: '#nagadmart', icon: Zap },
  { label: 'Careers', href: '#careers', icon: Truck },
  { label: 'Developers', href: '#developers', icon: Code2 },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] shadow-lg shadow-[oklch(0.68_0.19_50/0.3)] group-hover:shadow-[oklch(0.68_0.19_50/0.5)] transition-shadow">
              <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-white" strokeWidth={2.5} />
              <div className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-[oklch(0.55_0.22_25)] border-2 border-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight leading-none">
                <span className="text-gradient">Nagad</span>
                <span className="text-foreground">Fast</span>
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground font-medium tracking-wider uppercase">
                Smart Logistics
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-[oklch(0.68_0.19_50/0.05)]"
              >
                <link.icon className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                {link.label}
                <ChevronRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-sm font-medium hover:text-[oklch(0.68_0.19_50)]">
              Sign In
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.6_0.2_40)] hover:from-[oklch(0.65_0.2_48)] hover:to-[oklch(0.55_0.22_30)] text-white shadow-lg shadow-[oklch(0.68_0.19_50/0.3)] hover:shadow-[oklch(0.68_0.19_50/0.5)] transition-all font-semibold"
            >
              Get Started Free
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-xl">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0 bg-[oklch(0.99_0.005_85)]">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-6 border-b border-[oklch(0.92_0.01_80)]">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)]">
                        <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
                      </div>
                      <span className="text-lg font-extrabold">
                        <span className="text-gradient">Nagad</span>
                        <span>Fast</span>
                      </span>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4">
                    <div className="space-y-1">
                      {navLinks.map((link, i) => (
                        <motion.a
                          key={link.href}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-[oklch(0.68_0.19_50/0.05)] transition-colors"
                        >
                          <link.icon className="h-5 w-5" />
                          {link.label}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 border-t border-[oklch(0.92_0.01_80)] space-y-3">
                    <Button variant="outline" className="w-full" onClick={() => setMobileOpen(false)}>
                      Sign In
                    </Button>
                    <Button className="w-full bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] text-white">
                      Get Started Free
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}