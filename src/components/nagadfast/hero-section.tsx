'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import { formatNumber } from '@/lib/format';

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
  { icon: Clock, label: 'গড় ডেলিভারি', value: '১৮.৫ ঘন্টা', color: 'text-orange-600 dark:text-orange-400' },
  { icon: Shield, label: 'COD কভারেজ', value: '১০০%', color: 'text-red-600 dark:text-red-400' },
  { icon: Zap, label: 'AI অপটিমাইজড', value: '৬৬+ সার্ভিস', color: 'text-amber-600 dark:text-amber-400' },
  { icon: TrendingUp, label: 'আপটাইম', value: '৯৯.৯৯%', color: 'text-emerald-600 dark:text-emerald-400' },
];

const counterCards = [
  { label: 'পার্সেল ডেলিভারি', icon: Package, defaultVal: 15743280, gradient: 'from-[#F26522] to-[#D4541A]', statKey: 'totalParcels' as const, format: formatNumber },
  { label: 'সক্রিয় মার্চেন্ট', icon: Users, defaultVal: 12480, gradient: 'from-[#C41E3A] to-[#A01830]', statKey: 'totalMerchants' as const, format: formatNumber },
  { label: 'রাইডার', icon: MapPin, defaultVal: 8920, gradient: 'from-amber-500 to-orange-600', statKey: 'totalRiders' as const, format: formatNumber },
  { label: 'জেলা কভারেজ', icon: Shield, defaultVal: 64, gradient: 'from-emerald-500 to-green-600', statKey: 'districtsCovered' as const, format: (n: number) => n + '/64' },
];

export default function HeroSection() {
  const [stats, setStats] = useState<LiveStats | null>(null);

  useEffect(() => {
    let active = true;
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        if (res.ok && active) {
          setStats(await res.json());
        }
      } catch {
        // fallback silently
      }
    };
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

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

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          {/* Left Content — 60% */}
          <div className="lg:col-span-3 space-y-7">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="secondary"
                className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 hover:bg-[#F26522]/15 cursor-default"
              >
                🚀 বাংলাদেশের #১ AI-পাওয়ার্ড লজিস্টিকস
              </Badge>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-7xl font-extrabold leading-[1.08] tracking-tight"
            >
              <span className="text-foreground">আপনার পার্সেল, এখন</span>
              <br />
              <span className="text-gradient">দ্রুততম গতিতে</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              ৬৪ জেলা, ১০,০০০+ মার্চেন্ট, ১.৫ কোটি+ পার্সেল — AI রুট অপটিমাইজেশন, রিয়েল-টাইম ট্র্যাকিং এবং শক্তিশালী আর্কিটেকচার দিয়ে বাংলাদেশের জন্য তৈরি।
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
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-xl shadow-[#F26522]/25 hover:shadow-[#F26522]/40 transition-all text-base font-semibold px-8 py-6 rounded-2xl group"
              >
                ফ্রি ট্রায়াল শুরু করুন
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl px-8 py-6 text-base font-semibold border-border hover:bg-muted group"
              >
                <Play className="mr-2 h-4 w-4 text-[#F26522]" />
                ডেমো দেখুন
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

          {/* Right Visual — 40% */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 relative"
          >
            <div className="relative rounded-3xl bg-card/80 backdrop-blur-xl border border-border shadow-2xl shadow-[#F26522]/10 p-5 sm:p-6 overflow-hidden">
              {/* Animated border glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[#F26522]/30 via-transparent to-[#C41E3A]/30 animate-gradient pointer-events-none" />

              <div className="relative">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-muted-foreground font-medium">লাইভ অপারেশন</div>
                    <div className="text-xl font-extrabold text-foreground">রিয়েল-টাইম ড্যাশবোর্ড</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">LIVE</span>
                  </div>
                </div>

                {/* Phone Frame with Map */}
                <div className="relative mx-auto w-full max-w-[280px] rounded-[2rem] bg-gradient-to-b from-muted to-muted/50 p-2 mb-5">
                  {/* Phone notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-muted rounded-b-2xl z-10" />
                  {/* Phone screen */}
                  <div className="relative rounded-[1.5rem] bg-background overflow-hidden aspect-[9/14]">
                    <svg viewBox="0 0 180 280" className="w-full h-full" fill="none">
                      {/* Map background grid */}
                      <defs>
                        <pattern id="hero-map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-border" />
                        </pattern>
                        <linearGradient id="route-grad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#F26522" />
                          <stop offset="100%" stopColor="#C41E3A" />
                        </linearGradient>
                      </defs>
                      <rect width="180" height="280" fill="url(#hero-map-grid)" />
                      {/* Simplified map regions */}
                      <path d="M30 30 Q60 20 90 35 Q120 25 150 40 Q160 70 155 100 Q140 130 150 160 Q145 200 130 230 Q100 260 70 250 Q40 240 30 210 Q20 170 25 130 Q20 90 30 30Z" fill="#F26522" fillOpacity="0.06" stroke="#F26522" strokeOpacity="0.15" strokeWidth="1" />
                      {/* Route dots (cities) */}
                      <circle cx="85" cy="65" r="5" fill="#F26522" fillOpacity="0.15"><animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" /></circle>
                      <circle cx="85" cy="65" r="3" fill="#F26522" />
                      <text x="85" y="56" textAnchor="middle" fontSize="6" fontWeight="700" fill="#C41E3A">ঢাকা</text>

                      <circle cx="130" cy="90" r="2.5" fill="#C41E3A" opacity="0.7" />
                      <text x="130" y="84" textAnchor="middle" fontSize="5" fill="#6B7280">চট্টগ্রাম</text>

                      <circle cx="55" cy="95" r="2" fill="#C41E3A" opacity="0.7" />
                      <text x="55" y="90" textAnchor="middle" fontSize="5" fill="#6B7280">রাজশাহী</text>

                      <circle cx="120" cy="140" r="2" fill="#C41E3A" opacity="0.6" />
                      <text x="120" y="134" textAnchor="middle" fontSize="5" fill="#6B7280">বরিশাল</text>

                      <circle cx="65" cy="180" r="2" fill="#C41E3A" opacity="0.6" />
                      <text x="65" y="175" textAnchor="middle" fontSize="5" fill="#6B7280">খুলনা</text>

                      <circle cx="110" cy="55" r="2" fill="#C41E3A" opacity="0.7" />
                      <text x="110" y="50" textAnchor="middle" fontSize="5" fill="#6B7280">সিলেট</text>

                      <circle cx="60" cy="50" r="2" fill="#C41E3A" opacity="0.6" />
                      <text x="60" y="45" textAnchor="middle" fontSize="5" fill="#6B7280">রংপুর</text>

                      {/* Dotted route from Dhaka to Chittagong */}
                      <path d="M85 65 Q100 70 115 80 L130 90" stroke="url(#route-grad)" strokeWidth="2" strokeDasharray="4 4" fill="none">
                        <animate attributeName="stroke-dashoffset" values="0;-16" dur="1s" repeatCount="indefinite" />
                      </path>

                      {/* Animated truck along route */}
                      <g>
                        <animateMotion dur="4s" repeatCount="indefinite" path="M85 65 Q100 70 115 80 L130 90" />
                        <rect x="-8" y="-6" width="16" height="12" rx="2" fill="#F26522" />
                        <rect x="-12" y="-4" width="5" height="8" rx="1" fill="#C41E3A" />
                        <circle cx="-4" cy="7" r="2" fill="#1a1a1a" />
                        <circle cx="5" cy="7" r="2" fill="#1a1a1a" />
                      </g>

                      {/* Other route lines (subtle) */}
                      <path d="M85 65 Q70 80 55 95" stroke="#F26522" strokeWidth="1" strokeDasharray="3 3" fillOpacity="0.3" strokeOpacity="0.2">
                        <animate attributeName="stroke-dashoffset" values="0;-12" dur="2s" repeatCount="indefinite" />
                      </path>
                      <path d="M85 65 Q100 100 120 140" stroke="#F26522" strokeWidth="1" strokeDasharray="3 3" fillOpacity="0.3" strokeOpacity="0.2">
                        <animate attributeName="stroke-dashoffset" values="0;-12" dur="2.5s" repeatCount="indefinite" />
                      </path>

                      {/* Bottom status bar */}
                      <rect x="0" y="240" width="180" height="40" fill="white" fillOpacity="0.9" />
                      <rect x="0" y="240" width="180" height="40" className="dark:fill-[#1A1A1A]" fillOpacity="0.9" />
                      <rect x="12" y="252" width="8" height="8" rx="2" fill="#F26522" />
                      <rect x="26" y="253" width="60" height="3" rx="1.5" className="fill-foreground" opacity="0.5" />
                      <rect x="26" y="259" width="40" height="2.5" rx="1.25" className="fill-muted-foreground" opacity="0.4" />
                      <text x="150" y="260" textAnchor="middle" fontSize="7" fontWeight="700" fill="#16A34A">রাস্তায়</text>
                    </svg>
                  </div>
                </div>

                {/* Counter Grid 2x2 */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {counterCards.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="relative rounded-xl p-3 sm:p-4 text-white shadow-lg overflow-hidden"
                    >
                      <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.gradient}`} />
                      <div className="relative">
                        <item.icon className="h-4 w-4 mb-1.5 opacity-80" />
                        <div className="text-xl sm:text-2xl font-extrabold tabular-nums leading-none">
                          <AnimatedCounter
                            value={stats ? (stats[item.statKey] ?? item.defaultVal) : item.defaultVal}
                            formatFn={item.format}
                          />
                        </div>
                        <div className="text-[10px] sm:text-xs opacity-80 font-medium mt-1">{item.label}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Glass Card - Left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-3 sm:-left-8 top-[20%] rounded-2xl glass shadow-xl p-3 sm:p-4 max-w-[180px] z-10 hidden sm:block"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="h-6 w-6 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-xs font-bold">📍 রিয়েল-টাইম ট্র্যাকিং</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">৬৪ জেলায় রিয়েল-টাইম GPS ট্র্যাকিং</p>
            </motion.div>

            {/* Floating Glass Card - Right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-2 sm:-right-6 bottom-[25%] rounded-2xl glass shadow-xl p-3 sm:p-4 max-w-[190px] z-10 hidden sm:block"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="h-6 w-6 rounded-full bg-[#F26522]/10 flex items-center justify-center shrink-0">
                  <Shield className="h-3.5 w-3.5 text-[#F26522]" />
                </div>
                <span className="text-xs font-bold">💰 COD সেটেলমেন্ট ২৪ ঘন্টায়</span>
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