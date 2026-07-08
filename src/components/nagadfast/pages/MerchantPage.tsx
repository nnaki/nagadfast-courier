'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Truck,
  Banknote,
  CreditCard,
  LayoutDashboard,
  Radar,
  Headphones,
  ArrowRight,
  Phone,
  CheckCircle2,
  UserPlus,
  PackagePlus,
  MapPinCheck,
  CircleCheckBig,
  Star,
  Quote,
  Loader2,
  Users,
  Clock,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';

/* ========== SECTION 1: HERO ========== */
function HeroSection() {
  return (
    <section className="relative min-h-[60vh] hero-gradient overflow-hidden pt-12 sm:pt-20 pb-16">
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
              🏪 মার্চেন্ট সলিউশন
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight"
          >
            <span className="text-foreground">মার্চেন্টদের জন্য</span>
            <br />
            <span className="text-gradient">সম্পূর্ণ কুরিয়ার সমাধান</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            আপনার ই-কমার্স ব্যবসা দ্রুত বৃদ্ধি করুন নাগাদফাস্টের সাথে। দৈনিক আনলিমিটেড পিকআপ,
            ২৪ ঘন্টায় COD সেটেলমেন্ট এবং ৬৪ জেলায় ডেলিভারি গ্যারান্টি।
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-xl shadow-[#F26522]/25 hover:shadow-[#F26522]/40 transition-all text-base font-semibold px-8 py-6 rounded-2xl group"
            >
              ফ্রি একাউন্ট খুলুন
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-2xl px-8 py-6 text-base font-semibold border-border hover:bg-muted group"
            >
              ডেমো বুকিং করুন
            </Button>
          </motion.div>

          {/* Trust Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-4"
          >
            {[
              { icon: Users, label: 'মার্চেন্ট', value: '১০,০০০+' },
              { icon: Clock, label: 'COD সেটেলমেন্ট', value: '২৪hr' },
              { icon: MapPinCheck, label: 'জেলা কভারেজ', value: '৬৪ জেলা' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 px-5 py-3 rounded-xl glass-card shadow-sm"
              >
                <stat.icon className="h-5 w-5 text-[#F26522] shrink-0" />
                <div>
                  <div className="text-lg font-extrabold text-foreground leading-none">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========== SECTION 2: KEY FEATURES ========== */
const features = [
  {
    icon: Truck,
    title: 'আনলিমিটেড পিকআপ',
    description: 'প্রতিদিন আনলিমিটেড পার্সেল পিকআপ। কোনো সীমাবদ্ধতা নেই, আপনার যত খুশি পার্সেল পাঠান।',
    gradient: 'from-[#F26522] to-[#D4541A]',
  },
  {
    icon: Banknote,
    title: 'COD কালেকশন',
    description: 'মাত্র ১.৫% চার্জে ক্যাশ অন ডেলিভারি সুবিধা। নিরাপদে আপনার অর্থ সংগ্রহ।',
    gradient: 'from-[#C41E3A] to-[#A01830]',
  },
  {
    icon: CreditCard,
    title: 'ফাস্ট পেমেন্ট',
    description: '২৪ ঘন্টার মধ্যে পেমেন্ট সেটেলমেন্ট। বিকাশ, নগদ ও ব্যাংক ট্রান্সফার সুবিধা।',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    icon: LayoutDashboard,
    title: 'অনলাইন ড্যাশবোর্ড',
    description: 'শক্তিশালী ড্যাশবোর্ডে রিয়েল-টাইম অর্ডার, রিপোর্ট ও অ্যানালিটিক্স দেখুন।',
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    icon: Radar,
    title: 'রিয়েল-টাইম ট্র্যাকিং',
    description: 'প্রতিটি পার্সেলের লাইভ লোকেশন ট্র্যাক করুন। GPS চালিত রিয়েল-টাইম আপডেট।',
    gradient: 'from-cyan-500 to-cyan-700',
  },
  {
    icon: Headphones,
    title: '২৪/৭ সাপোর্ট',
    description: 'দিনরাত ২৪ ঘন্টা কাস্টমার সাপোর্ট। যেকোনো সমস্যায় দ্রুত সমাধান।',
    gradient: 'from-violet-500 to-purple-600',
  },
];

function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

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
          className="text-center mb-14 sm:mb-16"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            কেন নাগাদফাস্ট?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            মার্চেন্টদের জন্য <span className="text-gradient">বিশেষ ফিচার</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার ব্যবসার প্রতিটি প্রয়োজন মেটাতে ডিজাইন করা সমাধান
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-card rounded-2xl border border-border p-6 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              <div
                className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========== SECTION 3: HOW IT WORKS ========== */
const merchantSteps = [
  {
    number: '০১',
    icon: UserPlus,
    title: 'রেজিস্ট্রেশন',
    description: 'ফ্রি একাউন্ট খুলুন এবং আপনার ব্যবসার তথ্য দিন। ৫ মিনিটেই সম্পূর্ণ রেজিস্ট্রেশন।',
  },
  {
    number: '০২',
    icon: PackagePlus,
    title: 'পার্সেল তৈরি',
    description: 'ড্যাশবোর্ড বা API দিয়ে সহজেই পার্সেল অর্ডার তৈরি করুন। বাল্ক আপলোড সুবিধা।',
  },
  {
    number: '০৩',
    icon: MapPinCheck,
    title: 'পিকআপ',
    description: 'আমাদের রাইডার নির্ধারিত সময়ে আপনার ঠিকানায় এসে পার্সেল কালেক্ট করবে।',
  },
  {
    number: '০৪',
    icon: CircleCheckBig,
    title: 'ডেলিভারি ও পেমেন্ট',
    description: 'পার্সেল ডেলিভারির পর ২৪ ঘন্টার মধ্যে পেমেন্ট সেটেলমেন্ট।',
  },
];

function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-muted/50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            মার্চেন্ট হিসেবে <span className="text-gradient">কিভাবে শুরু করবেন?</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            মাত্র ৪টি সহজ ধাপে শুরু করুন নাগাদফাস্টের সাথে
          </p>
        </motion.div>

        <div className="relative">
          {/* Horizontal dashed line - desktop */}
          <div className="hidden lg:block absolute top-12 left-[15%] right-[15%] h-0.5">
            <div className="w-full h-full border-t-2 border-dashed border-primary/20" />
          </div>
          {/* Vertical dashed line - mobile */}
          <div className="lg:hidden absolute left-8 top-12 bottom-12 w-0.5">
            <div className="w-full h-full border-l-2 border-dashed border-primary/20" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {merchantSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                className="relative"
              >
                <div className="flex lg:flex-col items-start lg:items-center gap-5 lg:gap-0">
                  <div className="relative z-10 shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 text-xl font-extrabold"
                    >
                      {step.number}
                    </motion.div>
                  </div>
                  <div className="flex-1 lg:mt-6 rounded-2xl bg-card border p-5 sm:p-6 hover:shadow-lg hover:border-primary/20 transition-all w-full">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 mb-4">
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                    {i < merchantSteps.length - 1 && (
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

/* ========== SECTION 4: MERCHANT PRICING PREVIEW ========== */
const pricingTiers = [
  {
    name: 'স্টার্টার',
    price: '৳৩৫',
    unit: '/পার্সেল',
    volume: '০-৫০০ পার্সেল/মাস',
    popular: false,
    gradient: '',
    features: [
      'দৈনিক পিকআপ',
      'COD কালেকশন',
      'বেসিক ড্যাশবোর্ড',
      'ইমেইল সাপোর্ট',
      'মাসিক রিপোর্ট',
    ],
  },
  {
    name: 'প্রফেশনাল',
    price: '৳৪৫',
    unit: '/পার্সেল',
    volume: '৫০০-২০০০ পার্সেল/মাস',
    popular: true,
    gradient: 'from-[#F26522] to-[#C41E3A]',
    features: [
      'আনলিমিটেড পিকআপ',
      'COD কালেকশন',
      'অ্যাডভান্সড ড্যাশবোর্ড',
      'প্রায়োরিটি সাপোর্ট',
      'সাপ্তাহিক রিপোর্ট',
      'API অ্যাক্সেস',
      'বাল্ক আপলোড',
    ],
  },
  {
    name: 'এন্টারপ্রাইজ',
    price: 'কাস্টম',
    unit: '',
    volume: '২০০০+ পার্সেল/মাস',
    popular: false,
    gradient: '',
    features: [
      'সব প্রফেশনাল ফিচার',
      'ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার',
      'কাস্টম ইন্টিগ্রেশন',
      'SLA গ্যারান্টি',
      'কাস্টম রিপোর্ট',
      '২৪/৭ ফোন সাপোর্ট',
      'ভলিউম ডিসকাউন্ট',
    ],
  },
];

function PricingPreviewSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useAppStore((s) => s.navigate);

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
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
            প্রাইসিং প্ল্যান
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            আপনার ব্যবসার জন্য <span className="text-gradient">সঠিক প্ল্যান</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনার পার্সেল ভলিউম অনুযায়ী সেরা প্ল্যান বেছে নিন
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl border p-6 sm:p-8 transition-all hover:shadow-xl ${
                tier.popular
                  ? 'bg-foreground text-white border-foreground scale-[1.03] shadow-2xl shadow-primary/20'
                  : 'bg-card border-border hover:border-primary/20'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white border-0 px-4 py-1 text-xs font-bold shadow-lg">
                    জনপ্রিয়
                  </Badge>
                </div>
              )}

              <div className={`text-sm font-semibold mb-1 ${tier.popular ? 'text-white/70' : 'text-muted-foreground'}`}>
                {tier.volume}
              </div>
              <h3 className={`text-2xl font-extrabold mb-4 ${tier.popular ? 'text-white' : 'text-foreground'}`}>
                {tier.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-extrabold ${tier.popular ? 'text-white' : 'text-gradient'}`}>
                  {tier.price}
                </span>
                {tier.unit && (
                  <span className={`text-sm ${tier.popular ? 'text-white/60' : 'text-muted-foreground'}`}>
                    {tier.unit}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckCircle2 className={`h-5 w-5 shrink-0 mt-0.5 ${tier.popular ? 'text-emerald-400' : 'text-emerald-600 dark:text-emerald-400'}`} />
                    <span className={`text-sm ${tier.popular ? 'text-white/90' : 'text-foreground'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full rounded-xl font-semibold py-5 transition-all ${
                  tier.popular
                    ? 'bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-lg shadow-[#F26522]/30'
                    : 'bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white'
                }`}
              >
                {tier.name === 'এন্টারপ্রাইজ' ? 'যোগাযোগ করুন' : 'শুরু করুন'}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => navigate('pricing')}
            className="text-sm font-semibold text-primary hover:text-[#C41E3A] transition-colors inline-flex items-center gap-1.5"
          >
            সব প্ল্যান দেখুন
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ========== SECTION 5: DEMO BOOKING FORM ========== */
function DemoBookingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    businessName: '',
    volume: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.businessName || !form.volume) {
      toast.error('অনুগ্রহ করে সব প্রয়োজনীয় তথ্য পূরণ করুন');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          businessName: form.businessName,
          monthlyVolume: form.volume,
          message: form.message,
          type: 'merchant_demo',
        }),
      });
      if (res.ok) {
        toast.success('আপনার ডেমো বুকিং সফলভাবে জমা হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।');
        setForm({ name: '', phone: '', businessName: '', volume: '', message: '' });
      } else {
        toast.error('জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
      }
    } catch {
      toast.error('নেটওয়ার্ক সমস্যা। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-muted/50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
                ডেমো বুকিং
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
                ফ্রি ডেমো <span className="text-gradient">বুকিং করুন</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                আমাদের এক্সপার্ট টিম আপনার ব্যবসার প্রয়োজন অনুযায়ী সেরা সমাধান দেখাবে।
                ফর্ম পূরণ করুন, আমরা ২৪ ঘন্টার মধ্যে যোগাযোগ করব।
              </p>
            </div>

            <div className="space-y-4">
              {[
                { text: 'ব্যক্তিগত ডেমো সেশন' },
                { text: 'আপনার ব্যবসার জন্য কাস্টম প্ল্যান' },
                { text: 'API ইন্টিগ্রেশন গাইড' },
                { text: 'কোনো লুকানো চার্জ নেই' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="text-sm text-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">সরাসরি কল করুন</div>
                <div className="text-sm font-bold text-foreground">+8801777020475</div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-lg space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  নাম <span className="text-[#C41E3A]">*</span>
                </label>
                <Input
                  placeholder="আপনার পুরো নাম"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl h-11"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  ফোন নম্বর <span className="text-[#C41E3A]">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                    +880
                  </span>
                  <Input
                    placeholder="১৭XXXXXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="rounded-xl h-11 pl-14"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  ব্যবসার নাম <span className="text-[#C41E3A]">*</span>
                </label>
                <Input
                  placeholder="আপনার ব্যবসার নাম"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  className="rounded-xl h-11"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  মাসিক পার্সেল আনুমানিক <span className="text-[#C41E3A]">*</span>
                </label>
                <Select
                  value={form.volume}
                  onValueChange={(val) => setForm({ ...form, volume: val })}
                >
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="ভলিউম নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-100">১০০ এর কম</SelectItem>
                    <SelectItem value="100-500">১০০ - ৫০০</SelectItem>
                    <SelectItem value="500-2000">৫০০ - ২,০০০</SelectItem>
                    <SelectItem value="2000+">২,০০০+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  বার্তা
                </label>
                <Textarea
                  placeholder="আপনার বিশেষ প্রয়োজন বা প্রশ্ন লিখুন..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className="rounded-xl resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white rounded-xl font-semibold py-5 text-base shadow-lg shadow-[#F26522]/20 transition-all disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    জমা হচ্ছে...
                  </>
                ) : (
                  <>
                    ডেমো বুকিং করুন
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========== SECTION 6: MERCHANT TESTIMONIALS ========== */
const merchantTestimonials = [
  {
    name: 'রাকিব হাসান',
    business: 'ফ্যাশনহাব বিডি',
    role: 'প্রতিষ্ঠাতা',
    quote: 'নাগাদফাস্টের সাথে কাজ করার পর আমাদের ডেলিভারি স্পিড ৪০% বেড়েছে। অ্যাডভান্সড ড্যাশবোর্ডে সব রিপোর্ট এক জায়গায় পাই।',
    rating: 5,
    color: 'from-[#F26522] to-[#D4541A]',
  },
  {
    name: 'ফারহানা আক্তার',
    business: 'টেকশপ বিডি',
    role: 'CTO',
    quote: 'API ইন্টিগ্রেশন অনেক সহজ ছিল। আমাদের অর্ডার ম্যানেজমেন্ট সিস্টেমের সাথে পারফেক্টলি কাজ করে। ২৪ ঘন্টায় COD সেটেলমেন্ট অসাধারণ!',
    rating: 5,
    color: 'from-[#C41E3A] to-[#A01830]',
  },
  {
    name: 'মাহমুদুল হক',
    business: 'বইবাজার.কম',
    role: 'ম্যানেজিং ডিরেক্টর',
    quote: '৬৪ জেলায় ডেলিভারি সুবিধা আমাদের জন্য সবচেয়ে বড় সুবিধা। কাস্টমার সন্তুষ্টি অনেক বেড়েছে। রিটার্ন রেটও কমেছে।',
    rating: 5,
    color: 'from-amber-500 to-orange-600',
  },
];

function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            মার্চেন্টদের মতামত
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            সফল মার্চেন্টরা <span className="text-gradient">কী বলেন</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            নাগাদফাস্টে ব্যবসা বৃদ্ধি করা মার্চেন্টদের অভিজ্ঞতা
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {merchantTestimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              className="rounded-2xl bg-card border p-6 hover:shadow-lg hover:border-primary/15 transition-all"
            >
              <Quote className="h-8 w-8 text-primary/20 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`h-4 w-4 ${j < t.rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'}`}
                  />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div
                  className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shadow-md shrink-0`}
                >
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-foreground truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {t.role}, {t.business}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========== SECTION 7: FINAL CTA ========== */
function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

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
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-8"
            >
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-semibold text-white/80">ফ্রি শুরু — কোনো লুকানো চার্জ নেই</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight max-w-4xl mx-auto"
            >
              আজই নাগাদফাস্ট
              <br />
              <span className="bg-gradient-to-r from-[#F26522] to-amber-400 bg-clip-text text-transparent">
                মার্চেন্ট হন
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              ১০,০০০+ মার্চেন্ট ইতোমধ্যে নাগাদফাস্টে শিপিং করছেন। আপনিও যোগ দিন এবং সুপারস্পিড ডেলিভারি উপভোগ করুন।
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white shadow-2xl shadow-[#F26522]/30 hover:shadow-[#F26522]/50 transition-all text-lg font-bold px-10 py-7 rounded-2xl group w-full sm:w-auto"
              >
                ফ্রি একাউন্ট খুলুন
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl px-10 py-7 text-lg font-semibold border-white/15 text-white/80 hover:text-white hover:bg-white/5 w-full sm:w-auto"
              >
                <Phone className="mr-2 h-5 w-5" />
                আমাদের কল করুন
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========== MAIN PAGE ========== */
export default function MerchantPage() {
  return (
    <main>
      <HeroSection />
      <div className="section-divider" />
      <FeaturesSection />
      <div className="section-divider" />
      <HowItWorksSection />
      <div className="section-divider" />
      <PricingPreviewSection />
      <div className="section-divider" />
      <DemoBookingSection />
      <div className="section-divider" />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}