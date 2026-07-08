'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  Play,
  MapPin,
  Package,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { formatNumber } from '@/lib/format';
import { useAppStore } from '@/lib/store';

interface LiveStats {
  totalParcels: number;
  totalMerchants: number;
  totalRiders: number;
  districtsCovered: number;
  avgDeliveryHrs: number;
}

function AnimatedCounter({ value, formatFn }: { value: number; formatFn: (n: number) => string }) {
  const [display, setDisplay] = useState(0);
  const prevValue = useRef(0);

  useEffect(() => {
    const start = prevValue.current;
    const diff = value - start;
    const duration = 2000;
    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    prevValue.current = value;
  }, [value]);

  return <>{formatFn(Math.floor(display))}</>;
}

const trustBadges = [
  { icon: Clock, label: 'গড় ডেলিভারি', value: '১৮.৫ ঘন্টা', color: 'text-[#F26522]' },
  { icon: Shield, label: 'COD কভারেজ', value: '১০০%', color: 'text-[#C41E3A]' },
  { icon: Zap, label: 'AI অপটিমাইজড', value: '৬৬+ সার্ভিস', color: 'text-amber-600 dark:text-amber-400' },
  { icon: TrendingUp, label: 'আপটাইম', value: '৯৯.৯৯%', color: 'text-emerald-600 dark:text-emerald-400' },
];

const counterCards = [
  { label: 'পার্সেল ডেলিভারি', icon: Package, defaultVal: 15743280, gradient: 'from-[#F26522] to-[#D4541A]', statKey: 'totalParcels' as const, format: formatNumber },
  { label: 'সক্রিয় মার্চেন্ট', icon: Users, defaultVal: 12480, gradient: 'from-[#C41E3A] to-[#A01830]', statKey: 'totalMerchants' as const, format: formatNumber },
  { label: 'রাইডার', icon: MapPin, defaultVal: 8920, gradient: 'from-amber-500 to-orange-600', statKey: 'totalRiders' as const, format: formatNumber },
  { label: 'জেলা কভারেজ', icon: Shield, defaultVal: 64, gradient: 'from-emerald-500 to-green-600', statKey: 'districtsCovered' as const, format: (n: number) => n + '/64' },
];

const heroSlides = [
  {
    image: '/hero-images/hero-delivery-rider.png',
    alt: 'নাগাদফাস্ট ডেলিভারি রাইডার',
    badge: '🚀 রিয়েল-টাইম ডেলিভারি',
    title: 'আপনার পার্সেল, এখন',
    titleHighlight: 'দ্রুততম গতিতে',
    subtitle: '৬৪ জেলা, ১০,০০০+ মার্চেন্ট, ১.৫ কোটি+ পার্সেল — AI রুট অপটিমাইজেশন, রিয়েল-টাইম ট্র্যাকিং এবং শক্তিশালী আর্কিটেকচার দিয়ে বাংলাদেশের জন্য তৈরি।',
  },
  {
    image: '/hero-images/hero-warehouse-ops.png',
    alt: 'নাগাদফাস্ট হাব অপারেশন',
    badge: '📦 স্মার্ট হাব ম্যানেজমেন্ট',
    title: 'স্মার্ট অপারেশনস,',
    titleHighlight: 'ফলো-দ্য-সান প্রসেসিং',
    subtitle: 'AI-পাওয়ার্ড সর্টিং, বারকোড স্ক্যানিং, ইন্টার-হাব ট্রান্সফার — প্রতিটি পার্সেল ট্র্যাক হচ্ছে রিয়েল-টাইমে।',
  },
  {
    image: '/hero-images/hero-merchant-ecommerce.png',
    alt: 'নাগাদফাস্ট মার্চেন্ট',
    badge: '💰 COD সেটেলমেন্ট ২৪ ঘন্টায়',
    title: 'আপনার বিক্রি বাড়ান,',
    titleHighlight: 'স্মার্ট কমার্স টুলস দিয়ে',
    subtitle: 'ওয়েবসাইট বিল্ডার, AI মার্কেটিং, NagadMart শপ — সবকিছু একটি প্ল্যাটফর্মে। মাসিক ৳০ থেকে শুরু।',
  },
];

export default function HeroSection() {
  const [stats, setStats] = useState<LiveStats | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { setLoginModalOpen, navigate } = useAppStore();

  useEffect(() => {
    let active = true;
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (res.ok && active) setStats(await res.json());
      } catch { /* fallback */ }
    };
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => { active = false; clearInterval(interval); };
  }, []);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] hero-gradient overflow-hidden pt-16 sm:pt-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#F26522]/[0.07] blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#C41E3A]/[0.05] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#F26522]/[0.03] blur-3xl" />
        <div className="absolute inset-0 route-pattern opacity-30" />
        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-[20%] w-4 h-4 rounded-full bg-[#F26522]/40"
        />
        <motion.div
          animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] left-[10%] w-3 h-3 rounded-full bg-[#C41E3A]/40"
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[30%] right-[30%] w-2 h-2 rounded-full bg-amber-500/40"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[60vh]">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-7 order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              key={`badge-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge
                variant="secondary"
                className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 hover:bg-[#F26522]/15 cursor-default"
              >
                {slide.badge}
              </Badge>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              key={`heading-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold leading-[1.08] tracking-tight"
            >
              <span className="text-foreground">{slide.title}</span>
              <br />
              <span className="text-gradient">{slide.titleHighlight}</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              key={`sub-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              {slide.subtitle}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={() => setLoginModalOpen(true)}
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-xl shadow-[#F26522]/25 hover:shadow-[#F26522]/40 transition-all text-base font-semibold px-8 py-6 rounded-2xl group"
              >
                ফ্রি ট্রায়াল শুরু করুন
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('demo-booking')}
                className="rounded-2xl px-8 py-6 text-base font-semibold border-border hover:bg-muted group"
              >
                <Play className="mr-2 h-4 w-4 text-[#F26522]" />
                ডেমো বুক করুন
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl glass-card shadow-sm"
                >
                  <badge.icon className={`h-4 w-4 ${badge.color} shrink-0`} />
                  <div>
                    <div className="text-[11px] text-muted-foreground leading-none">{badge.label}</div>
                    <div className="text-sm font-bold leading-tight">{badge.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Image Carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#F26522]/15 border border-border/50 aspect-[16/10]">
              {/* Animated border glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[#F26522]/30 via-transparent to-[#C41E3A]/30 animate-gradient pointer-events-none z-10" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    priority={currentSlide === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Slide indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/70'
                    }`}
                    aria-label={`স্লাইড ${i + 1}`}
                  />
                ))}
              </div>

              {/* Arrow navigation */}
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/50 transition-colors z-20"
                aria-label="আগের স্লাইড"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/50 transition-colors z-20"
                aria-label="পরের স্লাইড"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Live Counter Grid */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-4">
              {counterCards.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="relative rounded-xl p-3 sm:p-4 text-white shadow-lg overflow-hidden"
                >
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.gradient}`} />
                  <div className="relative">
                    <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 mb-1 opacity-80" />
                    <div className="text-base sm:text-xl font-extrabold tabular-nums leading-none">
                      <AnimatedCounter
                        value={stats ? (stats[item.statKey] ?? item.defaultVal) : item.defaultVal}
                        formatFn={item.format}
                      />
                    </div>
                    <div className="text-[9px] sm:text-[11px] opacity-80 font-medium mt-1 truncate">{item.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Floating Glass Cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-3 sm:-left-8 top-[15%] rounded-2xl glass shadow-xl p-3 sm:p-4 max-w-[180px] z-10 hidden sm:block"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="h-6 w-6 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-xs font-bold">📍 রিয়েল-টাইম ট্র্যাকিং</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">৬৪ জেলায় রিয়েল-টাইম GPS ট্র্যাকিং</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-2 sm:-right-6 bottom-[25%] rounded-2xl glass shadow-xl p-3 sm:p-4 max-w-[190px] z-10 hidden sm:block"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="h-6 w-6 rounded-full bg-[#F26522]/10 flex items-center justify-center shrink-0">
                  <Shield className="h-3.5 w-3.5 text-[#F26522]" />
                </div>
                <span className="text-xs font-bold">💰 COD ২৪ ঘন্টায়</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">বিকাশ, নগদে অটো সেটেলমেন্ট</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 40V80H0V40Z" className="fill-background" fillOpacity="0.5" />
          <path d="M0 50C480 80 960 20 1440 50V80H0V50Z" className="fill-background" />
        </svg>
      </div>
    </section>
  );
}