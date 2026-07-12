'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Package,
  Truck,
  MapPin,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Smartphone,
} from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Smartphone,
    title: 'Create Shipment',
    description: 'Upload via Merchant Portal, API, or CSV. Auto-assign tracking ID, print labels instantly.',
    details: ['Single or bulk upload', 'Auto-validated addresses', 'Instant label generation', 'API or portal — your choice'],
    color: 'from-[#F26522] to-[#D4541A]',
    bgColor: 'bg-[#F26522/8]',
  },
  {
    step: '02',
    icon: Package,
    title: 'Smart Pickup & Sort',
    description: 'Rider picks up, hub scans & AI-sorts by zone. Optimized routes via our 66+ microservices.',
    details: ['Scheduled or on-demand pickup', 'Barcode/QR manifest scan', 'AI zone-sorting engine', 'Optimized hub routing'],
    color: 'from-[#C41E3A] to-[#A01830]',
    bgColor: 'bg-[#C41E3A/8]',
  },
  {
    step: '03',
    icon: Truck,
    title: 'AI-Optimized Delivery',
    description: 'Real-time GPS tracking, dynamic rerouting, OTP-verified handoff. Customer sees every step.',
    details: ['Live GPS on customer app', 'Dynamic rerouting on traffic', 'OTP + digital receipt', 'Proof of delivery capture'],
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-500/8]',
  },
  {
    step: '04',
    icon: BarChart3,
    title: 'COD Settle & Scale',
    description: 'Auto-reconcile COD, instant settlement to bKash/Nagad. AI insights for growth.',
    details: ['24hr auto-settlement', 'bKash & Nagad payout', 'Discrepancy auto-flag', 'AI growth recommendations'],
    color: 'from-emerald-500 to-green-600',
    bgColor: 'bg-emerald-500/8]',
  },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#F26522/0.03] blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-[#C41E3A/0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-[#F26522] mb-3">
            Simple. Fast. Reliable.
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            How <span style={{ color: '#F26522' }}>Nagad</span><span style={{ color: '#C41E3A' }}>Fast</span>
            <span className="text-gradient"> Works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From parcel creation to COD settlement — here&apos;s your shipment&apos;s journey in 4 simple steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
          {/* Connection line (desktop only) */}
          <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#F26522/20] via-[#C41E3A/20] to-emerald-500/20" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
              className="relative group"
            >
              <div className="relative rounded-3xl bg-[oklch(0.99_0.005_85)] border border-[oklch(0.92_0.01_80)] p-6 sm:p-7 hover:shadow-xl hover:shadow-[#F26522/8] hover:border-[#F26522/20] transition-all h-full">
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <step.icon className="h-6 w-6" />
                  </div>
                  <span className="text-5xl font-extrabold text-[oklch(0.92_0.01_80)] group-hover:text-[oklch(0.92_0.01_80)] transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{step.description}</p>

                <ul className="space-y-2">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}