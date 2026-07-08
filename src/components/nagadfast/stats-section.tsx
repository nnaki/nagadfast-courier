'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Package,
  Store,
  Users,
  MapPin,
  Clock,
  TrendingUp,
  Award,
  Headphones,
} from 'lucide-react';

const stats = [
  { icon: Package, value: '15.7M+', label: 'Parcels Delivered', desc: 'And counting — growing 40% YoY' },
  { icon: Store, value: '12,480+', label: 'Active Merchants', desc: 'From solopreneurs to enterprise' },
  { icon: Users, value: '8,920+', label: 'Verified Riders', desc: 'Background-checked, trained, GPS-equipped' },
  { icon: MapPin, value: '64/64', label: 'Districts Covered', desc: 'Every corner of Bangladesh' },
  { icon: Clock, value: '18.5 hrs', label: 'Average Delivery', desc: 'Same-day available in Dhaka & Chittagong' },
  { icon: TrendingUp, value: '99.99%', label: 'Platform Uptime', desc: 'Zero-downtime architecture' },
  { icon: Award, value: '#1', label: 'In Bangladesh', desc: 'AI-powered courier platform' },
  { icon: Headphones, value: '24/7', label: 'Support', desc: 'AI + human hybrid support system' },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-16 sm:py-20 bg-white relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-[oklch(0.68_0.19_50)] mb-3">
            Trusted by the best in Bangladesh
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Numbers That Speak
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative text-center p-5 sm:p-6 rounded-2xl bg-[oklch(0.99_0.005_85)] border border-[oklch(0.92_0.01_80)] hover:shadow-lg hover:shadow-[oklch(0.68_0.19_50/0.08)] hover:border-[oklch(0.68_0.19_50/0.2)] transition-all cursor-default"
            >
              <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_50/0.1)] to-[oklch(0.55_0.22_25/0.05)] text-[oklch(0.68_0.19_50)] mb-3 group-hover:scale-110 transition-transform">
                <stat.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-foreground mt-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-1 hidden sm:block">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}