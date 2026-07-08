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
  CheckCircle2,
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

const heroFeatures = [
  { icon: Clock, label: 'Avg. Delivery', value: '18.5 hrs', color: 'text-[oklch(0.68_0.19_50)]' },
  { icon: Shield, label: 'COD Coverage', value: '100%', color: 'text-[oklch(0.55_0.22_25)]' },
  { icon: Zap, label: 'AI Optimized', value: '66+ Services', color: 'text-amber-600' },
  { icon: TrendingUp, label: 'Uptime', value: '99.99%', color: 'text-emerald-600' },
];

const counters = [
  { label: 'Parcels Delivered', value: 15743280, icon: Package, format: formatNumber, gradient: 'from-[#F26522] to-[#D4541A]', shadow: 'shadow-[#F26522/20]' },
  { label: 'Active Merchants', value: 12480, icon: Users, format: formatNumber, gradient: 'from-[#C41E3A] to-[#A01830]', shadow: 'shadow-[#C41E3A/20]' },
  { label: 'Riders Nationwide', value: 8920, icon: MapPin, format: formatNumber, gradient: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-500/20' },
  { label: 'Districts Covered', value: 64, icon: Shield, format: (n: number) => n + '/64', gradient: 'from-emerald-500 to-green-600', shadow: 'shadow-emerald-500/20' },
];

// Simplified Bangladesh map dots for coverage visualization
const mapDots = [
  { x: 35, y: 45, label: 'Rangpur', active: true },
  { x: 42, y: 35, label: 'Dinajpur', active: true },
  { x: 55, y: 30, label: 'Sylhet', active: true },
  { x: 48, y: 42, label: 'Mymensingh', active: true },
  { x: 60, y: 55, label: 'Dhaka', active: true, main: true },
  { x: 50, y: 55, label: 'Rajshahi', active: true },
  { x: 65, y: 45, label: 'Chittagong', active: true },
  { x: 38, y: 55, label: 'Kushtia', active: true },
  { x: 55, y: 65, label: 'Barisal', active: true },
  { x: 45, y: 70, label: 'Khulna', active: true },
  { x: 70, y: 55, label: 'Cox Bazar', active: true },
  { x: 52, y: 48, label: 'Tangail', active: true },
  { x: 58, y: 50, label: 'Comilla', active: true },
  { x: 43, y: 48, label: 'Bogra', active: true },
  { x: 65, y: 38, label: 'Brahmanbaria', active: true },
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
        // fallback
      }
    };
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const getCounterValue = (defaultValue: number) => {
    if (!stats) return defaultValue;
    const mapping: Record<string, number> = {
      'Parcels Delivered': stats.totalParcels,
      'Active Merchants': stats.totalMerchants,
      'Riders Nationwide': stats.totalRiders,
      'Districts Covered': stats.districtsCovered,
    };
    return mapping['Parcels Delivered'] !== undefined && stats.totalParcels ? (mapping[counters.find(c => c.value === defaultValue)?.label ?? ''] ?? defaultValue) : defaultValue;
  };

  return (
    <section className="relative min-h-screen hero-gradient overflow-hidden pt-16 sm:pt-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[oklch(0.68_0.19_50/0.08)] blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[oklch(0.55_0.22_25/0.06)] blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[oklch(0.68_0.19_50/0.04)] blur-3xl" />
        <div className="absolute inset-0 map-pattern opacity-20" />
        {/* Animated gradient orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-[20%] w-4 h-4 rounded-full bg-[oklch(0.68_0.19_50/0.4)]"
        />
        <motion.div
          animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] left-[10%] w-3 h-3 rounded-full bg-[oklch(0.55_0.22_25/0.4)]"
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[30%] right-[30%] w-2 h-2 rounded-full bg-amber-500/40"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="secondary"
                className="px-4 py-1.5 text-sm font-semibold bg-[oklch(0.68_0.19_50/0.1)] text-[oklch(0.68_0.19_50)] border-[oklch(0.68_0.19_50/0.2)] hover:bg-[oklch(0.68_0.19_50/0.15)]"
              >
                <Zap className="mr-1.5 h-3.5 w-3.5" />
                Bangladesh&apos;s #1 AI-Powered Logistics Platform
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight"
            >
              <span className="text-foreground">Deliver at the</span>
              <br />
              <span className="text-gradient">Speed of Now</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-lg leading-relaxed"
            >
              64 districts, 10,000+ merchants, 15M+ parcels — powered by AI route optimization, 
              real-time tracking, and a zero-trust architecture built for Bangladesh.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-xl shadow-[#F26522/25] hover:shadow-[#F26522/40] transition-all text-base font-semibold px-8 py-6 rounded-2xl group"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl px-8 py-6 text-base font-semibold border-[oklch(0.92_0.01_80)] hover:bg-[oklch(0.68_0.19_50/0.05)] group"
              >
                <Play className="mr-2 h-4 w-4 text-[oklch(0.68_0.19_50)]" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              {heroFeatures.map((feat) => (
                <div
                  key={feat.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/60 border border-[oklch(0.92_0.01_80)] shadow-sm"
                >
                  <feat.icon className={`h-4 w-4 ${feat.color}`} />
                  <div>
                    <div className="text-xs text-muted-foreground leading-none">{feat.label}</div>
                    <div className="text-sm font-bold leading-tight">{feat.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Live Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl bg-white/80 backdrop-blur-xl border border-[oklch(0.92_0.01_80)] shadow-2xl shadow-[oklch(0.68_0.19_50/0.1)] p-6 sm:p-8 overflow-hidden">
              {/* Animated border glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-[#F26522/30] via-transparent to-[#C41E3A/30] animate-gradient pointer-events-none" />
              <div className="relative">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-sm text-muted-foreground font-medium">Live Operations</div>
                    <div className="text-2xl font-extrabold text-foreground">Real-Time Dashboard</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-semibold text-emerald-600">LIVE</span>
                  </div>
                </div>

                {/* Counter Grid - FIXED gradients */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {counters.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className={`relative rounded-2xl p-4 sm:p-5 text-white shadow-lg ${item.shadow}`}
                    >
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient}`} />
                      <div className="relative">
                        <item.icon className="h-5 w-5 mb-2 opacity-80" />
                        <div className="text-2xl sm:text-3xl font-extrabold tabular-nums">
                          <AnimatedCounter
                            value={
                              item.label === 'Parcels Delivered' ? (stats?.totalParcels ?? item.value) :
                              item.label === 'Active Merchants' ? (stats?.totalMerchants ?? item.value) :
                              item.label === 'Riders Nationwide' ? (stats?.totalRiders ?? item.value) :
                              (stats?.districtsCovered ?? item.value)
                            }
                            formatFn={item.format}
                          />
                        </div>
                        <div className="text-xs sm:text-sm opacity-80 font-medium mt-0.5">{item.label}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Bangladesh Coverage Mini Map */}
                <div className="mt-6 relative rounded-2xl bg-[oklch(0.96_0.02_70)] p-4 overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Coverage Map</div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-xs font-bold text-emerald-600">64/64 Districts</span>
                    </div>
                  </div>
                  <div className="relative h-32 sm:h-36">
                    <svg viewBox="0 0 100 85" className="w-full h-full" fill="none">
                      {/* Simplified Bangladesh outline */}
                      <path
                        d="M20 10 L35 5 L55 8 L70 5 L85 12 L90 25 L88 40 L85 55 L80 65 L70 75 L55 80 L40 78 L28 72 L18 60 L12 45 L15 28 L18 18 Z"
                        fill="oklch(0.68_0.19_50/0.08)"
                        stroke="oklch(0.68_0.19_50/0.2)"
                        strokeWidth="0.5"
                      />
                      {/* City dots */}
                      {mapDots.map((dot, i) => (
                        <g key={dot.label}>
                          {dot.main && (
                            <circle cx={dot.x} cy={dot.y} r="6" fill="oklch(0.68_0.19_50/0.15)">
                              <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
                            </circle>
                          )}
                          <circle
                            cx={dot.x}
                            cy={dot.y}
                            r={dot.main ? 2.5 : 1.5}
                            fill={dot.main ? '#F26522' : '#C41E3A'}
                            opacity={dot.main ? 1 : 0.7}
                          >
                            {dot.main && (
                              <animate attributeName="opacity" values="1;0.6;1" dur="1.5s" repeatCount="indefinite" />
                            )}
                          </circle>
                          {dot.main && (
                            <text x={dot.x} y={dot.y - 5} textAnchor="middle" fontSize="3" fontWeight="bold" fill="#C41E3A">
                              {dot.label}
                            </text>
                          )}
                        </g>
                      ))}
                      {/* Connection lines from Dhaka */}
                      {mapDots.filter(d => !d.main).slice(0, 6).map((dot, i) => (
                        <line
                          key={`line-${i}`}
                          x1={60} y1={55}
                          x2={dot.x} y2={dot.y}
                          stroke="oklch(0.68_0.19_50/0.15)"
                          strokeWidth="0.3"
                          strokeDasharray="1 1"
                        >
                          <animate attributeName="stroke-opacity" values="0.1;0.3;0.1" dur="3s" repeatCount="indefinite" begin={`${i * 0.4}s`} />
                        </line>
                      ))}
                    </svg>
                  </div>
                </div>

                {/* Activity Feed */}
                <div className="mt-4 space-y-2">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Recent Activity</div>
                  {[
                    { text: 'Parcel NF-84729 delivered in Chittagong', time: '2 min ago', color: 'bg-emerald-500' },
                    { text: 'New merchant registered — FashionHub BD', time: '5 min ago', color: 'bg-[#F26522]' },
                    { text: 'Rider AR-4521 completed 45 deliveries today', time: '8 min ago', color: 'bg-blue-500' },
                  ].map((activity, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.15 }}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[oklch(0.96_0.02_70)]"
                    >
                      <div className={`h-2 w-2 rounded-full ${activity.color} shrink-0`} />
                      <span className="text-sm text-foreground flex-1 truncate">{activity.text}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating notification cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-4 sm:-left-8 top-1/4 rounded-2xl glass shadow-xl p-3 sm:p-4 max-w-[200px] z-10"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                </div>
                <span className="text-xs font-bold">Live Tracking</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">Real-time GPS tracking across 64 districts</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-2 sm:-right-6 bottom-1/4 rounded-2xl glass shadow-xl p-3 sm:p-4 max-w-[180px] z-10"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="h-6 w-6 rounded-full bg-[#F26522/10] flex items-center justify-center">
                  <Shield className="h-3.5 w-3.5 text-[#F26522]" />
                </div>
                <span className="text-xs font-bold">COD Settlement</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">Auto-settlement to bKash & Nagad within 24hrs</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 50 1440 40V80H0V40Z" fill="white" fillOpacity="0.5" />
          <path d="M0 50C480 80 960 20 1440 50V80H0V50Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}