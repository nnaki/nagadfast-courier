'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Package,
  Truck,
  MapPinned,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  Zap,
  Clock,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

/* ──────────────── animation helpers ──────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: 'easeOut' },
  }),
};
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

function SectionHeading({
  tag,
  title,
  subtitle,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
    >
      {tag && (
        <motion.p
          variants={fadeUp}
          className="text-sm font-bold uppercase tracking-widest text-primary mb-3"
        >
          {tag}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} className="text-muted-foreground text-base sm:text-lg leading-relaxed">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

/* ──────────────── map data ──────────────── */
const mapDots = [
  { x: 35, y: 45, label: 'রংপুর', active: true, division: 'রংপুর' },
  { x: 42, y: 35, label: 'দিনাজপুর', active: true, division: 'রংপুর' },
  { x: 55, y: 30, label: 'সিলেট', active: true, division: 'সিলেট' },
  { x: 48, y: 42, label: 'ময়মনসিংহ', active: true, division: 'ময়মনসিংহ' },
  { x: 60, y: 55, label: 'ঢাকা', active: true, main: true, division: 'ঢাকা' },
  { x: 50, y: 55, label: 'রাজশাহী', active: true, division: 'রাজশাহী' },
  { x: 65, y: 45, label: 'চট্টগ্রাম', active: true, division: 'চট্টগ্রাম' },
  { x: 38, y: 55, label: 'কুষ্টিয়া', active: true, division: 'খুলনা' },
  { x: 55, y: 65, label: 'বরিশাল', active: true, division: 'বরিশাল' },
  { x: 45, y: 70, label: 'খুলনা', active: true, division: 'খুলনা' },
  { x: 70, y: 55, label: 'কক্সবাজার', active: true, division: 'চট্টগ্রাম' },
  { x: 52, y: 48, label: 'টাঙ্গাইল', active: true, division: 'ঢাকা' },
  { x: 58, y: 50, label: 'কুমিল্লা', active: true, division: 'চট্টগ্রাম' },
  { x: 43, y: 48, label: 'বগুড়া', active: true, division: 'রাজশাহী' },
  { x: 65, y: 38, label: 'ব্রাহ্মণবাড়িয়া', active: true, division: 'চট্টগ্রাম' },
];

const divisionColors: Record<string, string> = {
  'ঢাকা': '#F26522',
  'চট্টগ্রাম': '#C41E3A',
  'রাজশাহী': '#16A34A',
  'খুলনা': '#0891B2',
  'বরিশাল': '#E8973A',
  'সিলেট': '#7C3AED',
  'রংপুর': '#EC4899',
  'ময়মনসিংহ': '#0EA5E9',
};

/* ──────────────── division coverage data ──────────────── */
const divisions = [
  {
    name: 'ঢাকা বিভাগ',
    districtCount: '১৩ জেলা',
    districts: ['ঢাকা', 'গাজীপুর', 'নারায়ণগঞ্জ', 'মানিকগঞ্জ', 'মুন্সিগঞ্জ', 'রাজবাড়ী', 'শরীয়তপুর', 'মাদারীপুর', 'গোপালগঞ্জ', 'কিশোরগঞ্জ', 'টাঙ্গাইল', 'নরসিংদী', 'ফরিদপুর'],
    deliveryTypes: ['সেম-ডে', 'নেক্সট ডে', 'রেগুলার'],
    avgTime: '১২-৪৮ ঘন্টা',
    points: 85,
    color: '#F26522',
  },
  {
    name: 'চট্টগ্রাম বিভাগ',
    districtCount: '১১ জেলা',
    districts: ['চট্টগ্রাম', 'কক্সবাজার', 'কুমিল্লা', 'ফেনী', 'নোয়াখালী', 'লক্ষ্মীপুর', 'চাঁদপুর', 'ব্রাহ্মণবাড়িয়া', 'রাঙ্গামাটি', 'খাগড়াছড়ি', 'বান্দরবান'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '২৪-৭২ ঘন্টা',
    points: 62,
    color: '#C41E3A',
  },
  {
    name: 'রাজশাহী বিভাগ',
    districtCount: '৮ জেলা',
    districts: ['রাজশাহী', 'নাটোর', 'পাবনা', 'বগুড়া', 'নওগাঁ', 'চাঁপাইনবাবগঞ্ঞ', 'সিরাজগঞ্জ', 'জয়পুরহাট'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '২৪-৭২ ঘন্টা',
    points: 42,
    color: '#16A34A',
  },
  {
    name: 'খুলনা বিভাগ',
    districtCount: '১০ জেলা',
    districts: ['খুলনা', 'যশোর', 'কুষ্টিয়া', 'ঝিনাইদহ', 'মেহেরপুর', 'নড়াইল', 'চুয়াডাঙ্গা', 'মাগুরা', 'সাতক্ষীরা', 'বাগেরহাট'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '২৪-৭২ ঘন্টা',
    points: 48,
    color: '#0891B2',
  },
  {
    name: 'বরিশাল বিভাগ',
    districtCount: '৬ জেলা',
    districts: ['বরিশাল', 'পটুয়াখালী', 'ভোলা', 'বরগুনা', 'ঝালকাঠি', 'পিরোজপুর'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '২৪-৭২ ঘন্টা',
    points: 28,
    color: '#E8973A',
  },
  {
    name: 'সিলেট বিভাগ',
    districtCount: '৪ জেলা',
    districts: ['সিলেট', 'মৌলভীবাজার', 'হবিগঞ্জ', 'সুনামগঞ্জ'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '২৪-৪৮ ঘন্টা',
    points: 22,
    color: '#7C3AED',
  },
  {
    name: 'রংপুর বিভাগ',
    districtCount: '৮ জেলা',
    districts: ['রংপুর', 'দিনাজপুর', 'কুড়িগ্রাম', 'লালমনিরহাট', 'নীলফামারী', 'ঠাকুরগাঁও', 'পঞ্চগড়', 'গাইবান্ধা'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '৩৬-৭২ ঘন্টা',
    points: 38,
    color: '#EC4899',
  },
  {
    name: 'ময়মনসিংহ বিভাগ',
    districtCount: '৪ জেলা',
    districts: ['ময়মনসিংহ', 'জামালপুর', 'শেরপুর', 'নেত্রকোণা'],
    deliveryTypes: ['নেক্সট ডে', 'রেগুলার'],
    avgTime: '২৪-৪৮ ঘন্টা',
    points: 20,
    color: '#0EA5E9',
  },
];

/* ──────────────── coverage stats ──────────────── */
const coverageStats = [
  { icon: MapPinned, label: 'সম্পূর্ণ বাংলাদেশ', value: '৬৪/৬৪ জেলা', color: 'bg-primary/10 text-primary' },
  { icon: Building2, label: 'আপটাউন পয়েন্ট', value: '৩০০+', color: 'bg-[#C41E3A]/10 text-[#C41E3A]' },
  { icon: Building2, label: 'হাব', value: '১২৭+', color: 'bg-emerald-500/10 text-emerald-600' },
  { icon: Users, label: 'সক্রিয় রাইডার', value: '৮,৯২০+', color: 'bg-amber-500/10 text-amber-600' },
  { icon: Package, label: 'দৈনিক ডেলিভারি', value: '১৫,০০০+', color: 'bg-cyan-500/10 text-cyan-600' },
];

/* ──────────────── component ──────────────── */
export default function CoveragePage() {
  const navigate = useAppStore((s) => s.navigate);

  return (
    <main className="min-h-screen">
      {/* ═══════ HERO ═══════ */}
      <section className="hero-gradient route-pattern pt-32 pb-16 sm:pt-40 sm:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold uppercase tracking-widest text-primary mb-4"
          >
            কভারেজ
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-6"
          >
            সারা বাংলাদেশ জুড়ে <span className="text-gradient">কভারেজ</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            ৬৪ জেলায়, ৩০০+ ডেলিভারি পয়েন্টে আমাদের সেবা
          </motion.p>
          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 sm:gap-8"
          >
            {[
              { val: '৬৪ জেলা' },
              { val: '৩০০+ ডেলিভারি পয়েন্ট' },
              { val: '১২৭+ হাব' },
              { val: '৮,৯২০+ রাইডার' },
            ].map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-full bg-card border px-4 py-2 shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                <span className="text-sm font-semibold text-foreground">{s.val}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ INTERACTIVE MAP ═══════ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="কভারেজ ম্যাপ"
            title="বাংলাদেশ <span class='text-gradient'>কভারেজ ম্যাপ</span>"
            subtitle="৮ বিভাগে আমাদের নেটওয়ার্ক দেখুন"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-card border p-6 sm:p-10 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">বাংলাদেশ কভারেজ ম্যাপ</h3>
              <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-bold text-primary">৬৪/৬৪ জেলায় ডেলিভারি</span>
              </div>
            </div>

            <div className="relative">
              <svg viewBox="0 0 100 85" className="w-full max-w-2xl mx-auto" fill="none" aria-label="বাংলাদেশ কভারেজ ম্যাপ">
                <path
                  d="M20 10 L35 5 L55 8 L70 5 L85 12 L90 25 L88 40 L85 55 L80 65 L70 75 L55 80 L40 78 L28 72 L18 60 L12 45 L15 28 L18 18 Z"
                  fill="var(--muted)"
                  stroke="var(--border)"
                  strokeWidth="0.5"
                />
                {/* Routes from Dhaka */}
                {mapDots
                  .filter((d) => !d.main)
                  .map((dot, i) => (
                    <line
                      key={`route-${i}`}
                      x1={60}
                      y1={55}
                      x2={dot.x}
                      y2={dot.y}
                      stroke={divisionColors[dot.division] || 'var(--primary)'}
                      strokeWidth="0.3"
                      strokeDasharray="1 1"
                      opacity="0.2"
                    >
                      <animate
                        attributeName="opacity"
                        values="0.08;0.3;0.08"
                        dur="3s"
                        repeatCount="indefinite"
                        begin={`${i * 0.4}s`}
                      />
                    </line>
                  ))}
                {/* Dots */}
                {mapDots.map((dot) => (
                  <g key={dot.label}>
                    {dot.main && (
                      <circle cx={dot.x} cy={dot.y} r="6" fill="var(--primary)" opacity="0.15">
                        <animate attributeName="r" values="5;9;5" dur="2s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r={dot.main ? 2.5 : 1.5}
                      fill={dot.main ? 'var(--primary)' : divisionColors[dot.division] || 'var(--primary)'}
                      opacity={dot.main ? 1 : 0.7}
                    >
                      {dot.main && (
                        <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
                      )}
                    </circle>
                    <text
                      x={dot.x}
                      y={dot.y - 4.5}
                      textAnchor="middle"
                      fontSize={dot.main ? '3.2' : '2.2'}
                      fontWeight={dot.main ? 'bold' : 'normal'}
                      fill="var(--foreground)"
                      opacity={dot.main ? 1 : 0.75}
                    >
                      {dot.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Division legend */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {Object.entries(divisionColors).map(([name, color]) => (
                <div key={name} className="flex items-center gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-xs font-medium text-muted-foreground">{name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ DIVISION-WISE COVERAGE ═══════ */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="বিভাগ অনুযায়ী"
            title="বিভাগভিত্তিক <span class='text-gradient'>কভারেজ</span>"
            subtitle="প্রতিটি বিভাগের জেলা, ডেলিভারি টাইপ ও সময়"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <Card>
              <CardContent className="p-4 sm:p-6">
                <Accordion type="multiple" className="w-full">
                  {divisions.map((div, i) => (
                    <AccordionItem key={div.name} value={`div-${i}`}>
                      <AccordionTrigger className="hover:no-underline hover:text-primary py-5">
                        <div className="flex items-center gap-3 text-left">
                          <div
                            className="h-3 w-3 rounded-full shrink-0"
                            style={{ backgroundColor: div.color }}
                          />
                          <div>
                            <span className="text-sm sm:text-base font-bold text-foreground">{div.name}</span>
                            <span className="text-xs text-muted-foreground ml-2">({div.districtCount})</span>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pl-6 pb-2">
                          {/* Districts */}
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">জেলাসমূহ</p>
                            <div className="flex flex-wrap gap-2">
                              {div.districts.map((d) => (
                                <Badge
                                  key={d}
                                  variant="secondary"
                                  className="text-xs font-medium px-2.5 py-1"
                                >
                                  {d}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          {/* Info row */}
                          <div className="flex flex-wrap gap-6 pt-2">
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">ডেলিভারি টাইপ</p>
                              <div className="flex flex-wrap gap-1.5">
                                {div.deliveryTypes.map((t) => (
                                  <Badge key={t} className="text-xs font-semibold" style={{ backgroundColor: div.color + '18', color: div.color, border: 'none' }}>
                                    {t}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">গড় ডেলিভারি সময়</p>
                              <div className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-sm font-semibold text-foreground">{div.avgTime}</span>
                              </div>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">ডেলিভারি পয়েন্ট</p>
                              <span className="text-sm font-bold" style={{ color: div.color }}>
                                {div.points}+
                              </span>
                            </div>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ COVERAGE STATS ═══════ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="পরিসংখ্যান"
            title="কভারেজ <span class='text-gradient'>পরিসংখ্যান</span>"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {coverageStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <Card className="text-center hover:shadow-lg hover:border-primary/20 transition-all h-full">
                  <CardContent className="p-5 sm:p-6">
                    <div className={`h-11 w-11 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground font-medium">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ CTA ═══════ */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#C41E3A]" />
        <div className="absolute inset-0 route-pattern opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              আপনার এলাকায় ডেলিভারি আছে?
            </h2>
            <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              আমরা ৬৪ জেলায় ডেলিভারি সেবা প্রদান করি। আপনার পার্সেলের খরচ হিসাব করুন।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold text-base px-8"
                onClick={() => navigate('calculator')}
              >
                <Zap className="mr-2 h-4 w-4" />
                শিপিং ক্যালকুলেটর
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-bold text-base px-8"
                onClick={() => navigate('merchant')}
              >
                মার্চেন্ট হিসেবে যোগ দিন
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}