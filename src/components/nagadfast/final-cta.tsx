'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Truck, Shield, BarChart3, CheckCircle2 } from 'lucide-react';

const ctaBenefits = [
  { icon: Truck, text: 'Same-day delivery in Dhaka & Chittagong' },
  { icon: Shield, text: 'Zero-trust security with 99.99% uptime' },
  { icon: BarChart3, text: 'AI-powered analytics & fraud detection' },
  { icon: Zap, text: '24-hour COD auto-settlement' },
];

export default function FinalCTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] bg-foreground overflow-hidden"
        >
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#F26522/10] blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#C41E3A/10] blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.68_0.19_50/0.08),transparent_70%)]" />
            <div className="absolute inset-0 map-pattern opacity-5" />
          </div>

          <div className="relative px-6 sm:px-12 lg:px-20 py-16 sm:py-20 lg:py-24 text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-8"
            >
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-semibold text-white/80">Free to start — No credit card required</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-6 leading-tight max-w-4xl mx-auto"
            >
              আপনার বিজনেসকে দিন
              <br />
              <span className="bg-gradient-to-r from-[oklch(0.85_0.15_75)] to-amber-300 bg-clip-text text-transparent">
                সুপারস্পিডে
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              10,000+ merchants already shipping smarter with <span style={{ color: '#F26522' }}>Nagad</span><span style={{ color: '#C41E3A' }}>Fast</span>.
              Join them and deliver at the speed of now.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-2xl shadow-[#F26522/30] hover:shadow-[#F26522/50] transition-all text-lg font-bold px-10 py-7 rounded-2xl group w-full sm:w-auto"
              >
                Start Free — ৳0 Cost
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl px-10 py-7 text-lg font-semibold border-white/15 text-white/80 hover:text-white hover:bg-white/5 w-full sm:w-auto"
              >
                Talk to Sales
              </Button>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/40"
            >
              {ctaBenefits.map((b) => (
                <div key={b.text} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400/70" />
                  <span>{b.text}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}