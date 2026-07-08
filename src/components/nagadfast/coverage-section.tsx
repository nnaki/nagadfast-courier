'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Package,
  Store,
  Bike,
  MapPinned,
  Building2,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { formatNumber } from '@/lib/format';

interface Stats {
  totalParcels: number;
  totalMerchants: number;
  totalRiders: number;
  districtsCovered: number;
  totalHubs: number;
  totalRevenue: number;
  avgDeliveryHrs: number;
}

function AnimatedCounter({
  value,
  formatFn,
  inView,
}: {
  value: number;
  formatFn: (n: number) => string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [value, inView]);

  return <>{formatFn(Math.floor(display))}</>;
}

const mapDots = [
  { x: 35, y: 45, label: 'রংপুর', active: true },
  { x: 42, y: 35, label: 'দিনাজপুর', active: true },
  { x: 55, y: 30, label: 'সিলেট', active: true },
  { x: 48, y: 42, label: 'ময়মনসিংহ', active: true },
  { x: 60, y: 55, label: 'ঢাকা', active: true, main: true },
  { x: 50, y: 55, label: 'রাজশাহী', active: true },
  { x: 65, y: 45, label: 'চট্টগ্রাম', active: true },
  { x: 38, y: 55, label: 'কুষ্টিয়া', active: true },
  { x: 55, y: 65, label: 'বরিশাল', active: true },
  { x: 45, y: 70, label: 'খুলনা', active: true },
  { x: 70, y: 55, label: 'কক্সবাজার', active: true },
  { x: 52, y: 48, label: 'টাঙ্গাইল', active: true },
  { x: 58, y: 50, label: 'কুমিল্লা', active: true },
  { x: 43, y: 48, label: 'বগুড়া', active: true },
  { x: 65, y: 38, label: 'ব্রাহ্মণবাড়িয়া', active: true },
];

const divisions = [
  { name: 'ঢাকা বিভাগ', districts: '১৩ জেলা' },
  { name: 'চট্টগ্রাম বিভাগ', districts: '১১ জেলা' },
  { name: 'রাজশাহী বিভাগ', districts: '৮ জেলা' },
  { name: 'খুলনা বিভাগ', districts: '১০ জেলা' },
  { name: 'বরিশাল বিভাগ', districts: '৬ জেলা' },
  { name: 'সিলেট বিভাগ', districts: '৪ জেলা' },
  { name: 'রংপুর বিভাগ', districts: '৮ জেলা' },
  { name: 'ময়মনসিংহ বিভাগ', districts: '৪ জেলা' },
];

const statItems = [
  {
    key: 'totalParcels',
    label: 'পার্সেল ডেলিভারি',
    icon: Package,
    format: formatNumber,
    fallback: 15743280,
  },
  {
    key: 'totalMerchants',
    label: 'সক্রিয় মার্চেন্ট',
    icon: Store,
    format: (n: number) => n.toLocaleString('en-IN') + '+',
    fallback: 12480,
  },
  {
    key: 'totalRiders',
    label: 'রাইডার',
    icon: Bike,
    format: (n: number) => n.toLocaleString('en-IN') + '+',
    fallback: 8920,
  },
  {
    key: 'districtsCovered',
    label: 'জেলা কভারেজ',
    icon: MapPinned,
    format: (n: number) => n + '',
    fallback: 64,
  },
  {
    key: 'totalHubs',
    label: 'হাব',
    icon: Building2,
    format: (n: number) => n + '+',
    fallback: 127,
  },
  {
    key: 'avgDeliveryHrs',
    label: 'গড় ডেলিভারি',
    icon: Clock,
    format: (n: number) => n.toFixed(1) + ' ঘন্টা',
    fallback: 18.5,
  },
];

export default function CoverageSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => {});
  }, []);

  const getStatValue = (item: (typeof statItems)[0]) => {
    if (!stats) return item.fallback;
    const val = stats[item.key as keyof Stats];
    return val !== undefined && val !== null ? val : item.fallback;
  };

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: Coverage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            সারা দেশ
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            আমাদের <span className="text-gradient">কভারেজ</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start mb-20 sm:mb-28">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl bg-card border p-6 sm:p-8 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">
                  বাংলাদেশ কভারেজ ম্যাপ
                </h3>
                <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-bold text-primary">
                    ৬৪/৬৪ জেলায় ডেলিভারি
                  </span>
                </div>
              </div>
              <div className="relative">
                <svg
                  viewBox="0 0 100 85"
                  className="w-full"
                  fill="none"
                  aria-label="বাংলাদেশ কভারেজ ম্যাপ"
                >
                  <path
                    d="M20 10 L35 5 L55 8 L70 5 L85 12 L90 25 L88 40 L85 55 L80 65 L70 75 L55 80 L40 78 L28 72 L18 60 L12 45 L15 28 L18 18 Z"
                    fill="var(--muted)"
                    stroke="var(--border)"
                    strokeWidth="0.5"
                  />
                  {mapDots.map((dot, i) => (
                    <g key={dot.label}>
                      {dot.main && (
                        <circle
                          cx={dot.x}
                          cy={dot.y}
                          r="6"
                          fill="var(--primary)"
                          opacity="0.15"
                        >
                          <animate
                            attributeName="r"
                            values="5;8;5"
                            dur="2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        cx={dot.x}
                        cy={dot.y}
                        r={dot.main ? 2.5 : 1.5}
                        fill="var(--primary)"
                        opacity={dot.main ? 1 : 0.6}
                      >
                        {dot.main && (
                          <animate
                            attributeName="opacity"
                            values="1;0.5;1"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                      {dot.main && (
                        <text
                          x={dot.x}
                          y={dot.y - 5}
                          textAnchor="middle"
                          fontSize="3"
                          fontWeight="bold"
                          fill="var(--foreground)"
                        >
                          {dot.label}
                        </text>
                      )}
                    </g>
                  ))}
                  {mapDots
                    .filter((d) => !d.main)
                    .slice(0, 6)
                    .map((dot, i) => (
                      <line
                        key={`line-${i}`}
                        x1={60}
                        y1={55}
                        x2={dot.x}
                        y2={dot.y}
                        stroke="var(--primary)"
                        strokeWidth="0.3"
                        strokeDasharray="1 1"
                        opacity="0.15"
                      >
                        <animate
                          attributeName="opacity"
                          values="0.08;0.25;0.08"
                          dur="3s"
                          repeatCount="indefinite"
                          begin={`${i * 0.4}s`}
                        />
                      </line>
                    ))}
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Division List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="rounded-3xl bg-card border p-6 sm:p-8 h-full">
              <h3 className="text-lg font-bold text-foreground mb-6">
                ৮ বিভাগে সম্পূর্ণ কভারেজ
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {divisions.map((div, i) => (
                  <motion.div
                    key={div.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/60 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 w-2.5 rounded-full bg-primary shrink-0" />
                      <span className="text-sm font-semibold text-foreground">
                        {div.name}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {div.districts}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Part B: Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            সংখ্যায় আমরা
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            আমাদের <span className="text-gradient">পরিসংখ্যান</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {statItems.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="rounded-2xl bg-card border p-5 sm:p-6 text-center hover:shadow-lg hover:border-primary/20 transition-all"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 mx-auto mb-3">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-gradient mb-1 tabular-nums">
                <AnimatedCounter
                  value={getStatValue(item)}
                  formatFn={item.format}
                  inView={inView}
                />
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}