'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  PackagePlus,
  MapPinCheck,
  Radar,
  CircleCheckBig,
  ArrowRight,
} from 'lucide-react';

const steps = [
  {
    number: '০১',
    icon: PackagePlus,
    title: 'অর্ডার তৈরি করুন',
    description:
      'আপনার পোর্টালে লগইন করে অর্ডার তৈরি করুন অথবা API দিয়ে ইন্টিগ্রেট করুন',
  },
  {
    number: '০২',
    icon: MapPinCheck,
    title: 'পিকআপ নিশ্চিত করুন',
    description:
      'আমাদের রাইডার আপনার ঠিকানায় পৌঁছে পার্সেল কালেক্ট করবে',
  },
  {
    number: '০৩',
    icon: Radar,
    title: 'রিয়েল-টাইম ট্র্যাক করুন',
    description: 'পার্সেলের প্রতিটি ধাপ রিয়েল-টাইমে ট্র্যাক করুন',
  },
  {
    number: '০৪',
    icon: CircleCheckBig,
    title: 'ডেলিভারি সম্পন্ন',
    description:
      'পার্সেল ডেলিভারি হলে তাৎক্ষণিক নোটিফিকেশন পান এবং পেমেন্ট সেটেল হবে',
  },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-muted/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            সহজ প্রক্রিয়া
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            কিভাবে <span className="text-gradient">কাজ করে?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            মাত্র ৪টি সহজ ধাপে আপনার পার্সেল পাঠান
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Horizontal connection line - desktop */}
          <div className="hidden lg:block absolute top-12 left-[15%] right-[15%] h-0.5">
            <div className="w-full h-full border-t-2 border-dashed border-primary/20" />
          </div>

          {/* Vertical connection line - mobile */}
          <div className="lg:hidden absolute left-8 top-12 bottom-12 w-0.5">
            <div className="w-full h-full border-l-2 border-dashed border-primary/20" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                className="relative"
              >
                <div className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0">
                  {/* Step circle */}
                  <div className="relative z-10 shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 text-xl font-extrabold"
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 lg:mt-6 rounded-2xl bg-card border p-5 sm:p-6 hover:shadow-lg hover:border-primary/20 transition-all w-full">
                    {/* Icon */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 mb-4">
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>

                    {/* Arrow indicator on desktop (except last) */}
                    {i < steps.length - 1 && (
                      <div className="hidden lg:flex absolute -right-3 top-24 text-primary/30">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}