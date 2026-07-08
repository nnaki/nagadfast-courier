'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, TrendingUp, Shield, Zap } from 'lucide-react';

const testimonials = [
  {
    name: 'Arif Rahman',
    role: 'CEO, StyleHub Dhaka',
    content: 'NagadFast er Commerce OS amader order management 3x faster korlo. AI fraud detection diye fake order 95% komalo — eta khub boro savings.',
    rating: 5,
    metric: '3x',
    metricLabel: 'Faster Fulfillment',
    avatar: 'AR',
    color: 'from-[#F26522] to-[#D4541A]',
  },
  {
    name: 'Fatima Begum',
    role: 'Founder, FreshMart BD',
    content: 'Same-day delivery Dhaka te available kora amader customer satisfaction 40% bariye diyalo. Returns o auto-process hoy — alada kono tension nai.',
    rating: 5,
    metric: '40%',
    metricLabel: 'More Satisfaction',
    avatar: 'FB',
    color: 'from-[#C41E3A] to-[#A01830]',
  },
  {
    name: 'Kamal Hossain',
    role: 'CTO, TechBazar',
    content: 'API integration shudu 2 din laglo. Webhook events diye amader inventory real-time sync hoy. Developer experience onek professional.',
    rating: 5,
    metric: '2 din',
    metricLabel: 'Integration Time',
    avatar: 'KH',
    color: 'from-amber-500 to-orange-600',
  },
];

const trustLogos = [
  { name: 'bKash', abbr: 'bK' },
  { name: 'Nagad', abbr: 'NG' },
  { name: 'Pathao', abbr: 'PT' },
  { name: 'Daraz', abbr: 'DZ' },
  { name: 'Pickaboo', abbr: 'PK' },
  { name: 'Chaldal', abbr: 'CH' },
];

const trustMetrics = [
  { icon: TrendingUp, label: 'Month-over-Month Growth', value: '12.4%' },
  { icon: Shield, label: 'Fraud Prevention Rate', value: '99.7%' },
  { icon: Zap, label: 'Avg. API Response Time', value: '<50ms' },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-[oklch(0.99_0.005_85)] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] rounded-full bg-[#F26522/0.04] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-[#C41E3A] mb-3">
            Trusted by 10,000+ Businesses
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Merchants Love
            <span className="text-gradient"> NagadFast</span>
          </h2>
        </motion.div>

        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-14"
        >
          {trustMetrics.map((m) => (
            <div key={m.label} className="text-center">
              <m.icon className="h-5 w-5 text-[#F26522] mx-auto mb-1" />
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground">{m.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-16"
        >
          {trustLogos.map((logo) => (
            <div
              key={logo.name}
              className="h-12 px-5 rounded-xl bg-white border border-[oklch(0.92_0.01_80)] flex items-center justify-center shadow-sm hover:shadow-md hover:border-[#F26522/20] transition-all"
            >
              <span className="text-sm font-bold text-muted-foreground/60 tracking-wider">{logo.name}</span>
            </div>
          ))}
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <Card className="h-full border-[oklch(0.92_0.01_80)] hover:shadow-xl hover:shadow-[#F26522/8] hover:border-[#F26522/15] transition-all">
                <CardContent className="p-6 sm:p-7 flex flex-col h-full">
                  {/* Quote icon */}
                  <Quote className="h-8 w-8 text-[#F26522/20] mb-4" />

                  {/* Rating */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                    &ldquo;{t.content}&rdquo;
                  </p>

                  {/* Metric highlight */}
                  <div className="rounded-xl bg-gradient-to-r from-[#F26522/5] to-[#C41E3A/5] border border-[#F26522/10] p-3 mb-5">
                    <div className="text-2xl font-extrabold text-[#F26522]">{t.metric}</div>
                    <div className="text-xs text-muted-foreground font-medium">{t.metricLabel}</div>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shadow-md`}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}