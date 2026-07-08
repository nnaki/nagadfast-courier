'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Code2,
  Package,
  UserCheck,
  BarChart3,
  Warehouse,
  RotateCcw,
  ShoppingBag,
  Cpu,
  Apple,
  Pill,
  BookOpen,
  Sparkles,
  Home,
  Sprout,
  Search,
  PenTool,
  FlaskConical,
  Rocket,
  Download,
  Phone,
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  TrendingDown,
  Truck,
  Quote,
  Building2,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '@/lib/store';

/* ──────────────── Data ──────────────── */

const heroStats = [
  { label: '৫০+ কর্পোরেট ক্লায়েন্ট', value: '৫০+' },
  { label: '৯৯.৯% আপটাইম', value: '৯৯.৯%' },
  { label: 'SLA গ্যারান্টি', value: 'SLA' },
  { label: 'ডেডিকেটেড ম্যানেজার', value: '১:১' },
];

const features = [
  {
    icon: Code2,
    title: 'কাস্টম API ইন্টিগ্রেশন',
    tags: ['REST API', 'Webhook', 'SDK'],
    description: 'আপনার ERP, CRM বা ই-কমার্স প্ল্যাটফর্মের সাথে সহজে সংযুক্ত করুন। REST API, Webhook, এবং SDK দিয়ে সম্পূর্ণ অটোমেশন সম্ভব।',
  },
  {
    icon: Package,
    title: 'হাই-ভলিউম হ্যান্ডলিং',
    tags: ['লক্ষ লক্ষ পার্সেল', 'স্কেলেবল'],
    description: 'প্রতিদিন লক্ষ লক্ষ পার্সেল প্রসেস করার সক্ষমতা। পিক সিজনেও কোনো পারফরম্যান্স সমস্যা নেই।',
  },
  {
    icon: UserCheck,
    title: 'ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার',
    tags: ['পার্সোনালাইজড সাপোর্ট', '২৪/৭'],
    description: 'প্রতিটি এন্টারপ্রাইজ ক্লায়েন্টের জন্য একজন ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার যিনি আপনার সব চাহিদা দেখভাল করবেন।',
  },
  {
    icon: BarChart3,
    title: 'অ্যাডভান্সড অ্যানালিটিক্স',
    tags: ['রিপোর্ট', 'ড্যাশবোর্ড', 'BI'],
    description: 'বিস্তারিত রিপোর্ট ও রিয়েল-টাইম ড্যাশবোর্ড দিয়ে আপনার লজিস্টিক্স অপারেশন মনিটর ও অপটিমাইজ করুন।',
  },
  {
    icon: Warehouse,
    title: 'মাল্টিপল ওয়্যারহাউজ',
    tags: ['সারা দেশ', '১২৭+ হাব'],
    description: 'সারা বাংলাদেশে ১২৭+ হাব ও ৩০০+ ডেলিভারি পয়েন্টে ওয়্যারহাউজ সুবিধা। আপনার কাছেই স্টোরেজ।',
  },
  {
    icon: RotateCcw,
    title: 'রিভার্স লজিস্টিক্স',
    tags: ['রিটার্ন ম্যানেজমেন্ট', 'ERP'],
    description: 'কাস্টমার রিটার্ন, এক্সচেঞ্জ ও রিফান্ড প্রসেস সম্পূর্ণ অটোমেটেড সিস্টেমে পরিচালনা করুন।',
  },
];

const industries = [
  { icon: ShoppingBag, name: 'ই-কমার্স ও ফ্যাশন', description: 'কাপড়, জুতা, এক্সেসরিজ ও লাইফস্টাইল প্রোডাক্ট ডেলিভারি' },
  { icon: Cpu, name: 'ইলেকট্রনিক্স', description: 'মোবাইল, ল্যাপটপ, গ্যাজেট ও ইলেকট্রনিক যন্ত্রপাতি' },
  { icon: Apple, name: 'ফুড ও গ্রোসারি', description: 'ফ্রেশ ফুড, গ্রোসারি ও কোল্ড চেইন ডেলিভারি' },
  { icon: Pill, name: 'ফার্মাসি ও হেলথকেয়ার', description: 'ওষুধ, মেডিকেল সরবরাহ ও হেলথকেয়ার প্রোডাক্ট' },
  { icon: BookOpen, name: 'প্রকাশনা ও বই', description: 'বই, স্টেশনারি ও শিক্ষা সামগ্রী ডেলিভারি' },
  { icon: Sparkles, name: 'কসমেটিক্স', description: 'বিউটি প্রোডাক্ট, স্কিনকেয়ার ও পারসোনাল কেয়ার' },
  { icon: Home, name: 'হোম অ্যান্ড লিভিং', description: 'ফার্নিচার, হোম ডেকর ও কিচেন আইটেম' },
  { icon: Sprout, name: 'এগ্রি প্রোডাক্টস', description: 'কৃষি পণ্য, সিডস, সার ও গ্রামীণ সরবরাহ' },
];

const processSteps = [
  {
    icon: Search,
    title: 'রিকোয়ারমেন্ট অ্যানালাইসিস',
    description: 'আপনার ব্যবসার প্রয়োজনীয়তা, ভলিউম ও চ্যালেঞ্জ বিশ্লেষণ করি',
  },
  {
    icon: PenTool,
    title: 'কাস্টম সলিউশন ডিজাইন',
    description: 'আপনার জন্য কাস্টমাইজড লজিস্টিক্স সলিউশন ডিজাইন করি',
  },
  {
    icon: FlaskConical,
    title: 'ইন্টিগ্রেশন ও টেস্টিং',
    description: 'API ইন্টিগ্রেশন, পাইলট টেস্টিং ও কোয়ালিটি যাচাই',
  },
  {
    icon: Rocket,
    title: 'লঞ্চ ও অনগোয়িং সাপোর্ট',
    description: 'সম্পূর্ণ লঞ্চ সাপোর্ট এবং কন্টিনিউয়াস অপটিমাইজেশন',
  },
];

const caseStudies = [
  {
    companyType: 'বড় ই-কমার্স প্ল্যাটফর্ম',
    title: 'ডেইলি ৫,০০০+ পার্সেল',
    metric: '৪০%',
    metricLabel: 'খরচ হ্রাস',
    description: 'দেশের অন্যতম বড় ফ্যাশন ই-কমার্স প্ল্যাটফর্ম নাগাদফাস্টে সুইচ করে ডেলিভারি খরচ ৪০% কমিয়েছে এবং ডেলিভারি স্পিড ৩০% বাড়িয়েছে।',
    quote: 'নাগাদফাস্টের API ইন্টিগ্রেশন আমাদের অপারেশন সম্পূর্ণ অটোমেট করে দিয়েছে।',
    icon: TrendingDown,
    highlights: ['API ইন্টিগ্রেশন', 'অটোমেটেড শিপিং', 'রিয়েল-টাইম ট্র্যাকিং'],
  },
  {
    companyType: 'ফার্মাসি চেইন',
    title: '৬৪ জেলায় COD ডেলিভারি',
    metric: '৯৯.২%',
    metricLabel: 'ডেলিভারি রেট',
    description: '৬৪ জেলায় ওষুধ ডেলিভারি নিশ্চিত করতে নাগাদফাস্টের কোল্ড চেইন লজিস্টিক্স ব্যবহার করেছে শীর্ষ ফার্মাসি চেইন।',
    quote: 'সংবেদনশীল ওষুধ ডেলিভারিতে নাগাদফাস্টের নির্ভরযোগ্যতা অতুলনীয়।',
    icon: ShieldCheck,
    highlights: ['কোল্ড চেইন', '৬৪ জেলা কভারেজ', 'COD ম্যানেজমেন্ট'],
  },
  {
    companyType: 'ফুড ডেলিভারি',
    title: 'কোল্ড চেইন লজিস্টিক্স',
    metric: 'সেম-ডে',
    metricLabel: 'ঢাকায় ডেলিভারি',
    description: 'ফুড ডেলিভারি কোম্পানি নাগাদফাস্টের সাথে কাজ করে ঢাকায় একই দিনে ডেলিভারি নিশ্চিত করছে।',
    quote: 'একই দিনে ডেলিভারি নিশ্চিত করে আমাদের কাস্টমার সন্তুষ্টি ২৫% বেড়েছে।',
    icon: Truck,
    highlights: ['সেম-ডে ডেলিভারি', 'তাপমাত্রা নিয়ন্ত্রণ', 'লাস্ট মাইল অপটিমাইজেশন'],
  },
];

/* ──────────────── Component ──────────────── */

export default function EnterprisePage() {
  const goBack = useAppStore((s) => s.goBack);
  const heroRef = useRef<HTMLDivElement>(null);
  const featRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLDivElement>(null);
  const procRef = useRef<HTMLDivElement>(null);
  const caseRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const heroInView = useInView(heroRef, { once: true, margin: '-80px' });
  const featInView = useInView(featRef, { once: true, margin: '-80px' });
  const indInView = useInView(indRef, { once: true, margin: '-80px' });
  const procInView = useInView(procRef, { once: true, margin: '-80px' });
  const caseInView = useInView(caseRef, { once: true, margin: '-80px' });
  const contactInView = useInView(contactRef, { once: true, margin: '-80px' });

  const [formData, setFormData] = useState({
    company: '',
    designation: '',
    email: '',
    phone: '',
    volume: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, type: 'enterprise', plan: 'enterprise' }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'আপনার তথ্য সফলভাবে জমা হয়েছে!');
        setFormData({ company: '', designation: '', email: '', phone: '', volume: '', message: '' });
      } else {
        toast.error('কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।');
      }
    } catch {
      toast.error('নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* ═══════ Section 1: Hero ═══════ */}
      <section ref={heroRef} className="relative tracking-bar-gradient overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#F26522]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#C41E3A]/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 route-pattern opacity-30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-6 hover:bg-[#F26522]/15">
              <Building2 className="mr-1.5 h-3.5 w-3.5" />
              এন্টারপ্রাইজ সলিউশন
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-6 leading-tight">
              এন্টারপ্রাইজ গ্রেড
              <span className="text-gradient"> লজিস্টিকস সলিউশন</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
              বড় কর্পোরেট ও ই-কমার্স প্ল্যাটফর্মের জন্য কাস্টমাইজড সমাধান —
              API ইন্টিগ্রেশন, ডেডিকেটেড সাপোর্ট ও SLA গ্যারান্টি সহ।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white shadow-xl rounded-xl px-8 py-5 text-base font-semibold hover:shadow-[#F26522]/30 transition-all"
              >
                <Download className="mr-2 h-4 w-4" />
                সলিউশন ব্রোশার ডাউনলোড
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-xl px-8 py-5 text-base font-semibold"
                onClick={() => contactRef.current?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Phone className="mr-2 h-4 w-4" />
                এন্টারপ্রাইজ টিমের সাথে কথা বলুন
              </Button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
              {heroStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="glass-card rounded-2xl p-4 sm:p-5 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 2: Enterprise Features ═══════ */}
      <section ref={featRef} className="py-20 sm:py-28 relative route-pattern">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={featInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
              কোর ফিচার
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              এন্টারপ্রাইজ গ্রেড <span className="text-gradient">ফিচার সমূহ</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              বড় প্রতিষ্ঠানের জটিল লজিস্টিক্স চাহিদা মেটাতে ডিজাইন করা শক্তিশালী ফিচার
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={featInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              >
                <Card className="h-full border-border/60 hover:shadow-xl hover:border-[#F26522]/20 hover:-translate-y-1 transition-all duration-300 group cursor-default">
                  <CardContent className="p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F26522]/10 to-[#C41E3A]/5 text-[#F26522] mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{feature.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {feature.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs bg-[#F26522]/5 text-[#F26522] border-[#F26522]/10">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 3: Industries We Serve ═══════ */}
      <section ref={indRef} className="py-20 sm:py-28 bg-background relative">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={indInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              ইন্ডাস্ট্রি কভারেজ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              আমরা যেসব <span className="text-gradient">ইন্ডাস্ট্রিতে</span> কাজ করি
            </h2>
            <p className="text-muted-foreground text-lg">
              বিভিন্ন শিল্প খাতের জন্য বিশেষায়িত লজিস্টিক্স সমাধান
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {industries.map((industry, i) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 16 }}
                animate={indInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
              >
                <Card className="h-full border-border/50 hover:shadow-lg hover:border-[#F26522]/20 hover:-translate-y-1 transition-all duration-300 group cursor-default">
                  <CardContent className="p-5 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F26522]/10 to-[#C41E3A]/5 text-[#F26522] mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                      <industry.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5">{industry.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{industry.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 4: Enterprise Process ═══════ */}
      <section ref={procRef} className="py-20 sm:py-28 relative route-pattern">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={procInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <Clock className="mr-1.5 h-3.5 w-3.5" />
              প্রক্রিয়া
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              এন্টারপ্রাইজ অনবোর্ডিং <span className="text-gradient">প্রক্রিয়া</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              ৪টি সহজ ধাপে আপনার এন্টারপ্রাইজ লজিস্টিক্স শুরু করুন
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Connection line */}
            <div className="hidden sm:block absolute top-[3rem] left-[3rem] right-[3rem] h-0.5 bg-gradient-to-r from-[#F26522]/30 via-[#C41E3A]/30 to-[#F26522]/30" />
            <div className="sm:hidden absolute top-[2.5rem] left-[2.5rem] bottom-[2.5rem] w-0.5 bg-gradient-to-b from-[#F26522]/30 via-[#C41E3A]/30 to-[#F26522]/30" />

            <div className="grid sm:grid-cols-4 gap-6 sm:gap-4">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={procInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
                  className="relative text-center"
                >
                  {/* Step number circle */}
                  <div className="relative z-10 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-gradient-to-br from-[#F26522] to-[#C41E3A] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#F26522]/20">
                    <span className="text-white font-extrabold text-lg sm:text-xl">{i + 1}</span>
                  </div>
                  <div className="bg-background border border-border/50 rounded-2xl p-4 sm:p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F26522]/10 text-[#F26522] mx-auto mb-3">
                      <step.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="sm:hidden flex justify-center my-2">
                      <ArrowDown className="h-5 w-5 text-[#F26522]/30" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 5: Enterprise Case Studies ═══════ */}
      <section ref={caseRef} className="py-20 sm:py-28 bg-background relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#F26522]/3 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={caseInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              কেস স্টাডি
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              সাফল্যের <span className="text-gradient">গল্প</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              আমাদের এন্টারপ্রাইজ ক্লায়েন্টদের সাফল্যের কাহিনী
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.title}
                initial={{ opacity: 0, y: 20 }}
                animate={caseInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.12 }}
              >
                <Card className="h-full border-border/50 hover:shadow-xl hover:border-[#F26522]/20 transition-all duration-300 group">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Icon + Company Type */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F26522] to-[#C41E3A] text-white shrink-0">
                        <cs.icon className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary" className="text-xs bg-[#F26522]/5 text-[#F26522] border-[#F26522]/10">
                        {cs.companyType}
                      </Badge>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground mb-3">{cs.title}</h3>

                    {/* Big Metric */}
                    <div className="mb-4">
                      <span className="text-3xl sm:text-4xl font-extrabold text-gradient">{cs.metric}</span>
                      <span className="text-sm text-muted-foreground ml-2">{cs.metricLabel}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{cs.description}</p>

                    {/* Quote */}
                    <div className="bg-[#F26522]/5 border-l-3 border-[#F26522] rounded-r-lg p-3 mb-4">
                      <div className="flex items-start gap-2">
                        <Quote className="h-4 w-4 text-[#F26522] shrink-0 mt-0.5" />
                        <p className="text-xs text-foreground/70 italic leading-relaxed">{cs.quote}</p>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {cs.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3 w-3 text-[#F26522]" />
                          {h}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 6: Contact CTA ═══════ */}
      <section ref={contactRef} className="py-20 sm:py-28 tracking-bar-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#F26522]/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-[#C41E3A]/5 blur-3xl" />
          <div className="absolute inset-0 route-pattern opacity-20" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              আপনার ব্যবসার জন্য <span className="text-gradient">কাস্টম সমাধান</span> খুঁজছেন?
            </h2>
            <p className="text-lg text-white/60">
              আমাদের এন্টারপ্রাইজ টিম আপনার জন্য সেরা সলিউশন তৈরি করবে
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">কোম্পানির নাম *</label>
                      <Input
                        required
                        placeholder="কোম্পানির নাম লিখুন"
                        value={formData.company}
                        onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">পদবি *</label>
                      <Input
                        required
                        placeholder="আপনার পদবি"
                        value={formData.designation}
                        onChange={(e) => setFormData((p) => ({ ...p, designation: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">ইমেইল *</label>
                      <Input
                        required
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">ফোন *</label>
                      <Input
                        required
                        placeholder="০১XXXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white/70 mb-1.5 block">মাসিক পার্সেল ভলিউম</label>
                    <Input
                      placeholder="যেমন: ৫,০০০ - ১০,০০০ পার্সেল/মাস"
                      value={formData.volume}
                      onChange={(e) => setFormData((p) => ({ ...p, volume: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white/70 mb-1.5 block">বার্তা</label>
                    <Textarea
                      placeholder="আপনার প্রয়োজনীয়তা বিস্তারিত লিখুন..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white shadow-xl rounded-xl font-semibold py-5 hover:shadow-[#F26522]/30 transition-all"
                  >
                    {submitting ? 'জমা হচ্ছে...' : 'এন্টারপ্রাইজ সলিউশনের জন্য আবেদন করুন'}
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}