'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Banknote,
  Clock,
  AlertTriangle,
  Package,
  Shield,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';

/* ========== SECTION 2: DELIVERY PRICING TABLE ========== */
const dhakaPricing = [
  { service: 'সেম-ডে (ঢাকা)', time: '১২ ঘন্টা', basePrice: '৳৬০', extraKg: '৳১৫', cod: '১.৫%' },
  { service: 'নেক্সট ডে (ঢাকা)', time: '২৪ ঘন্টা', basePrice: '৳৫০', extraKg: '৳১২', cod: '১.৫%' },
  { service: 'নেক্সট ডে (সারাদেশ)', time: '২৪-৪৮ ঘন্টা', basePrice: '৳৭০', extraKg: '৳২০', cod: '১.৫%' },
  { service: 'রেগুলার (সারাদেশ)', time: '৪৮-৭২ ঘন্টা', basePrice: '৳৪৫', extraKg: '৳১৫', cod: '১.৫%' },
  { service: 'হাব-টু-হাব', time: '৪৮-৯৬ ঘন্টা', basePrice: '৳৩০', extraKg: '৳১০', cod: '১%' },
];

const outsidePricing = [
  { service: 'সেম-ডে (ঢাকা)', time: '১২ ঘন্টা', basePrice: '৳৭০', extraKg: '৳১৮', cod: '১.৫%' },
  { service: 'নেক্সট ডে (ঢাকা)', time: '২৪ ঘন্টা', basePrice: '৳৬০', extraKg: '৳১৫', cod: '১.৫%' },
  { service: 'নেক্সট ডে (সারাদেশ)', time: '২৪-৪৮ ঘন্টা', basePrice: '৳৮০', extraKg: '৳২৫', cod: '১.৫%' },
  { service: 'রেগুলার (সারাদেশ)', time: '৪৮-৭২ ঘন্টা', basePrice: '৳৫৫', extraKg: '৳১৮', cod: '১.৫%' },
  { service: 'হাব-টু-হাব', time: '৪৮-৯৬ ঘন্টা', basePrice: '৳৩৫', extraKg: '৳১২', cod: '১%' },
];

function PricingTableSection({ isOutside }: { isOutside: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const pricingData = isOutside ? outsidePricing : dhakaPricing;

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            ডেলিভারি চার্জ
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            সার্ভিস অনুযায়ী <span className="text-gradient">প্রাইসিং</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {isOutside ? 'ঢাকার বাইরে থেকে পাঠানোর জন্য প্রাইসিং' : 'ঢাকার ভিতরে পাঠানোর জন্য প্রাইসিং'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-border bg-card overflow-hidden shadow-lg max-w-5xl mx-auto"
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="text-sm font-bold px-4 sm:px-6 py-4">সার্ভিস</TableHead>
                  <TableHead className="text-sm font-bold px-4 sm:px-6 py-4 text-center">সময়</TableHead>
                  <TableHead className="text-sm font-bold px-4 sm:px-6 py-4 text-center">ওজন (১ কেজি পর্যন্ত)</TableHead>
                  <TableHead className="text-sm font-bold px-4 sm:px-6 py-4 text-center">অতিরিক্ত প্রতি কেজি</TableHead>
                  <TableHead className="text-sm font-bold px-4 sm:px-6 py-4 text-center">COD চার্জ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingData.map((row, i) => (
                  <TableRow key={row.service} className={i === 0 ? 'bg-primary/5' : ''}>
                    <TableCell className="px-4 sm:px-6 py-4 font-semibold text-foreground">
                      <div className="flex items-center gap-2">
                        {i === 0 && (
                          <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border-amber-200 dark:border-amber-800 text-[10px] px-2 py-0">
                            সবচেয়ে দ্রুত
                          </Badge>
                        )}
                        <span>{row.service}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 sm:px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        {row.time}
                      </div>
                    </TableCell>
                    <TableCell className="px-4 sm:px-6 py-4 text-center font-bold text-foreground">
                      {row.basePrice}
                    </TableCell>
                    <TableCell className="px-4 sm:px-6 py-4 text-center text-muted-foreground">
                      {row.extraKg}
                    </TableCell>
                    <TableCell className="px-4 sm:px-6 py-4 text-center">
                      <Badge variant="secondary" className="text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40">
                        {row.cod}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-sm text-muted-foreground mt-4 max-w-5xl mx-auto"
        >
          * সকল মূল্য বাংলাদেশি টাকায় (৳) এবং ভ্যাট ব্যতীত। ভলিউমেট্রিক ওজন প্রযোজ্য হতে পারে।
        </motion.p>
      </div>
    </section>
  );
}

/* ========== SECTION 3: ZONE-BASED PRICING CARDS ========== */
const divisions = [
  {
    name: 'ঢাকা',
    zones: [
      { label: 'জোন A (ঢাকা মেট্রো)', range: '৳৪৫ - ৳৬০' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৳৫৫ - ৭০' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৬৫ - ৳৮০' },
    ],
    icon: '🏛️',
  },
  {
    name: 'চট্টগ্রাম',
    zones: [
      { label: 'জোন A (চট্টগ্রাম সিটি)', range: '৳৫০ - ৳৬৫' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৳৬০ - ৳৭৫' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭০ - ৳৮৫' },
    ],
    icon: '⛰️',
  },
  {
    name: 'রাজশাহী',
    zones: [
      { label: 'জোন A (রাজশাহী সিটি)', range: '৳৫৫ - ৳৭০' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৳৬৫ - ৳৮০' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭৫ - ৳৯০' },
    ],
    icon: '🫐',
  },
  {
    name: 'খুলনা',
    zones: [
      { label: 'জোন A (খুলনা সিটি)', range: '৳৫৫ - ৳৭০' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৳৬৫ - ৳৮০' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭৫ - ৯০' },
    ],
    icon: '🌿',
  },
  {
    name: 'বরিশাল',
    zones: [
      { label: 'জোন A (বরিশাল সিটি)', range: '৳৫৫ - ৳৭০' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৬৫ - ৮০' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭৫ - ৳৯০' },
    ],
    icon: '🌊',
  },
  {
    name: 'সিলেট',
    zones: [
      { label: 'জোন A (সিলেট সিটি)', range: '৳৫৫ - ৳৭০' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৳৬৫ - ৳৮০' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭৫ - ৳৯০' },
    ],
    icon: '🍃',
  },
  {
    name: 'রংপুর',
    zones: [
      { label: 'জোন A (রংপুর সিটি)', range: '৳৫৫ - ৳৭০' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৬৫ - ৮০' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭৫ - ৯০' },
    ],
    icon: '🌾',
  },
  {
    name: 'ময়মনসিংহ',
    zones: [
      { label: 'জোন A (ময়মনসিংহ সিটি)', range: '৳৫০ - ৬৫' },
      { label: 'জোন B (বিভাগীয় শহর)', range: '৳৬০ - ৭৫' },
      { label: 'জোন C (উপজেলা/গ্রাম)', range: '৳৭০ - ৮৫' },
    ],
    icon: '🌲',
  },
];

function ZonePricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-muted/50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 sm:mb-16"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            জোন ভিত্তিক প্রাইসিং
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            বিভাগ অনুযায়ী <span className="text-gradient">মূল্য</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            প্রতিটি বিভাগে ৩টি জোন — মেট্রো, বিভাগীয় শহর ও উপজেলা/গ্রাম
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {divisions.map((div, i) => (
            <motion.div
              key={div.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl bg-card border border-border p-5 hover:shadow-lg hover:border-primary/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{div.icon}</span>
                <h3 className="text-lg font-bold text-foreground">{div.name}</h3>
              </div>
              <div className="space-y-3">
                {div.zones.map((zone) => (
                  <div
                    key={zone.label}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-muted/50"
                  >
                    <span className="text-xs text-muted-foreground leading-tight">{zone.label}</span>
                    <span className="text-sm font-bold text-foreground whitespace-nowrap ml-2">
                      {zone.range}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========== SECTION 4: COD CHARGES ========== */
function CodChargesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            COD চার্জ
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            COD কালেকশন ও <span className="text-gradient">সেটেলমেন্ট</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            স্বচ্ছ COD চার্জ এবং দ্রুত পেমেন্ট সেটেলমেন্ট
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* COD Charge Slabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#F26522] to-[#C41E3A] flex items-center justify-center shrink-0">
                <Banknote className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">COD চার্জ স্ল্যাব</h3>
            </div>

            <div className="space-y-4">
              {[
                { range: '৳০ - ৳১,০০০', charge: '১.৫%', highlight: false },
                { range: '৳১,০০০ - ৳৫,০০০', charge: '১%', highlight: true },
                { range: '৳৫,০০০+', charge: '০.৭৫%', highlight: false },
              ].map((slab) => (
                <div
                  key={slab.range}
                  className={`flex items-center justify-between py-3.5 px-4 rounded-xl ${
                    slab.highlight ? 'bg-primary/10 border border-primary/20' : 'bg-muted/50'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-foreground">{slab.range}</div>
                    <div className="text-xs text-muted-foreground">COD পরিমাণ</div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-sm font-bold px-3 py-1 ${
                      slab.highlight
                        ? 'bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white border-0'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    {slab.charge}
                  </Badge>
                </div>
              ))}

              <div className="pt-3 border-t border-border">
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">ন্যূনতম সেটেলমেন্ট:</span> ৳৫০০
                </div>
              </div>
            </div>
          </motion.div>

          {/* Settlement Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shrink-0">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">সেটেলমেন্ট পদ্ধতি</h3>
            </div>

            <div className="space-y-4">
              {[
                { method: 'বিকাশ', time: '২৪ ঘন্টা', icon: '💰', desc: 'মোবাইল ব্যাংকিং', highlight: true },
                { method: 'নগদ', time: '২৪ ঘন্টা', icon: '💳', desc: 'মোবাইল ব্যাংকিং', highlight: false },
                { method: 'ব্যাংক ট্রান্সফার', time: '২৪-৪৮ ঘন্টা', icon: '🏦', desc: 'সরাসরি ব্যাংকে', highlight: false },
              ].map((item) => (
                <div
                  key={item.method}
                  className={`flex items-center gap-4 py-3.5 px-4 rounded-xl transition-all ${
                    item.highlight ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800' : 'bg-muted/50'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-foreground">{item.method}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-primary">{item.time}</div>
                    <div className="text-[10px] text-muted-foreground">সেটেলমেন্ট</div>
                  </div>
                </div>
              ))}

              <div className="pt-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm text-muted-foreground">
                    অটো-সেটেলমেন্ট সুবিধা — ন্যূনতম ৳৫০০ হলে স্বয়ংক্রিয় পেমেন্ট
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========== SECTION 5: ADDITIONAL CHARGES ========== */
function AdditionalChargesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-muted/50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#C41E3A]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            অতিরিক্ত চার্জ
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            অন্যান্য <span className="text-gradient">চার্জ ও শর্তাবলী</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            স্বচ্ছতার জন্য সকল অতিরিক্ত চার্জ এখানে
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {[
            {
              icon: Package,
              title: 'রিটার্ন চার্জ',
              price: '৳৩০/পার্সেল',
              description: 'ডেলিভারি ব্যর্থ হলে বা কাস্টমার রিটার্ন করলে প্রযোজ্য',
              color: 'from-[#C41E3A] to-[#A01830]',
            },
            {
              icon: Package,
              title: 'ওজন অতিরিক্ত',
              price: '৳১৫-২০/কেজি',
              description: '১ কেজির বেশি ওজনের জন্য অতিরিক্ত প্রতি কেজি চার্জ',
              color: 'from-amber-500 to-orange-600',
            },
            {
              icon: AlertTriangle,
              title: 'বিশেষ হ্যান্ডলিং',
              price: '৳৫০+',
              description: 'ভঙ্গুর বা বিশেষ যত্ন প্রয়োজন এমন পণ্যের জন্য',
              color: 'from-violet-500 to-purple-600',
            },
            {
              icon: Calculator,
              title: 'ভলিউমেট্রিক ওজন',
              price: 'ফর্মুলা ভিত্তিক',
              description: 'L × W × H ÷ 5000 = ভলিউমেট্রিক ওজন (কেজি)। প্রকৃত ও ভলিউমেট্রিকের মধ্যে বেশিটি প্রযোজ্য',
              color: 'from-cyan-500 to-cyan-700',
            },
          ].map((charge, i) => (
            <motion.div
              key={charge.title}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl bg-card border border-border p-5 hover:shadow-lg hover:border-primary/20 transition-all"
            >
              <div
                className={`h-11 w-11 rounded-xl bg-gradient-to-br ${charge.color} flex items-center justify-center mb-4 shadow-md`}
              >
                <charge.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-1">{charge.title}</h3>
              <div className="text-lg font-extrabold text-gradient mb-2">{charge.price}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{charge.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Volumetric formula callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 max-w-5xl mx-auto"
        >
          <div className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5 sm:p-6 shadow-sm">
            <div className="h-10 w-10 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-foreground mb-1">ভলিউমেট্রিক ওজন ক্যালকুলেশন</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                আপনার পার্সেলের প্রকৃত ওজন এবং ভলিউমেট্রিক ওজনের মধ্যে যেটি বেশি হবে সেটি দিয়ে চার্জ হিসাব করা হবে।
                উদাহরণস্বরূপ: একটি ৩০×২০×১০ সেমি আকারের পার্সেলের ভলিউমেট্রিক ওজন = (৩০×২০×১০) ÷ ৫০০০ = ১.২ কেজি।
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========== SECTION 6: CTA ========== */
function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useAppStore((s) => s.navigate);

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] bg-foreground overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#F26522]/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#C41E3A]/10 blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="absolute inset-0 route-pattern opacity-5" />
          </div>

          <div className="relative px-6 sm:px-12 lg:px-20 py-16 sm:py-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight max-w-4xl mx-auto"
            >
              আপনার শিপিং খরচ
              <br />
              <span className="bg-gradient-to-r from-[#F26522] to-amber-400 bg-clip-text text-transparent">
                এখনই হিসাব করুন
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg sm:text-xl text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              আমাদের ফ্রি শিপিং ক্যালকুলেটর দিয়ে আপনার পার্সেলের সঠিক খরচ জানুন।
              কোনো লুকানো চার্জ নেই।
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                onClick={() => navigate('calculator')}
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-2xl shadow-[#F26522]/30 hover:shadow-[#F26522]/50 transition-all text-lg font-bold px-10 py-7 rounded-2xl group w-full sm:w-auto"
              >
                <Calculator className="mr-2 h-5 w-5" />
                শিপিং খরচ হিসাব করুন
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('merchant')}
                className="rounded-2xl px-10 py-7 text-lg font-semibold border-white/15 text-white/80 hover:text-white hover:bg-white/5 w-full sm:w-auto"
              >
                মার্চেন্ট হিসেবে শুরু করুন
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========== MAIN PAGE ========== */
export default function PricingPage() {
  const [isOutside, setIsOutside] = useState(false);

  return (
    <main>
      {/* Hero with toggle */}
      <section className="relative hero-gradient overflow-hidden pt-12 sm:pt-20 pb-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#F26522]/[0.06] blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-[#C41E3A]/[0.04] blur-3xl" />
          <div className="absolute inset-0 route-pattern opacity-20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="secondary"
                className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 hover:bg-[#F26522]/15 cursor-default"
              >
                💰 স্বচ্ছ প্রাইসিং
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight"
            >
              <span className="text-foreground">স্বচ্ছ ও সাশ্রয়ী</span>
              <br />
              <span className="text-gradient">প্রাইসিং</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              কোনো লুকানো চার্জ নেই, সব স্বচ্ছ। আপনার পার্সেল ভলিউম অনুযায়ী
              সেরা রেট পান।
            </motion.p>

            {/* Zone Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center"
            >
              <div className="inline-flex items-center rounded-2xl bg-card border border-border p-1.5 shadow-sm">
                <button
                  onClick={() => setIsOutside(false)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    !isOutside
                      ? 'bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white shadow-md'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  ঢাকার ভিতরে
                </button>
                <button
                  onClick={() => setIsOutside(true)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isOutside
                      ? 'bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white shadow-md'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  ঢাকার বাইরে
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />
      <PricingTableSection isOutside={isOutside} />
      <div className="section-divider" />
      <ZonePricingSection />
      <div className="section-divider" />
      <CodChargesSection />
      <div className="section-divider" />
      <AdditionalChargesSection />
      <CTASection />
    </main>
  );
}