'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  TrendingUp,
  DollarSign,
  Package,
  ShoppingCart,
  CreditCard,
  Crown,
  BarChart3,
  Users,
  Target,
  Zap,
  ArrowRight,
  Send,
  Rocket,
  Store,
  Newspaper,
  Building2,
  Home,
  Globe,
  Layers,
  PieChart,
  Banknote,
  HandCoins,
  ChevronRight,
  Gem,
} from 'lucide-react';
import { toast } from 'sonner';
import { useNavigation } from '@/lib/store';
import { formatNumber } from '@/lib/format';

/* ──────────────── Data ──────────────── */

const heroStats = [
  { label: 'YoY গ্রোথ', value: '২০০%+' },
  { label: 'মোট পার্সেল', value: '১.৫Cr+' },
  { label: 'মার্চেন্ট', value: '১০,০০০+' },
];

const marketStats = [
  { label: 'ই-কমার্স মার্কেট CAGR', value: '২৫%+', sublabel: 'বার্ষিক প্রবৃদ্ধি' },
  { label: 'লজিস্টিকস মার্কেট', value: '৳৫০,০০০', sublabel: 'কোটি+ মার্কেট সাইজ' },
  { label: 'TAM', value: '৳১,০০,০০০', sublabel: 'কোটি মোট সম্ভাব্য বাজার' },
  { label: 'SAM', value: '৳২০,০০০', sublabel: 'কোটি সেবাযোগ্য বাজার' },
];

const revenueStreams = [
  {
    icon: Truck,
    title: 'ডেলিভারি ফি',
    percentage: '৬০%',
    description: 'পার্সেল ডেলিভারি থেকে প্রাথমিক আয় — সেম-ডে, নেক্সট-ডে, রেগুলার সার্ভিস',
  },
  {
    icon: CreditCard,
    title: 'COD চার্জ',
    percentage: '২০%',
    description: 'ক্যাশ অন ডেলিভারি হ্যান্ডলিং ও কালেকশন ফি',
  },
  {
    icon: Crown,
    title: 'ভ্যালু-অ্যাডেড সার্ভিস',
    percentage: '১২%',
    description: 'প্রিমিয়াম প্যাকেজিং, ইন্স্যুরেন্স, ওয়্যারহাউজিং সার্ভিস',
  },
  {
    icon: Gem,
    title: 'সাবস্ক্রিপশন',
    percentage: '৮%',
    description: 'মার্চেন্ট সাবস্ক্রিপশন প্ল্যান, এন্টারপ্রাইজ কনট্রাক্ট',
  },
];

const keyMetrics = [
  { label: 'GMV', value: '৳১,৫০০', unit: 'কোটি+', icon: DollarSign, color: 'from-[#F26522] to-[#C41E3A]' },
  { label: 'মাসিক অ্যাক্টিভ মার্চেন্ট', value: '৮,৫০০', unit: '+', icon: Users, color: 'from-emerald-500 to-emerald-700' },
  { label: 'মাসিক পার্সেল', value: '১৫', unit: 'লক্ষ+', icon: Package, color: 'from-blue-500 to-blue-700' },
  { label: 'ডেলিভারি সাকসেস রেট', value: '৯৭.৫', unit: '%', icon: Target, color: 'from-amber-500 to-amber-700' },
  { label: 'রেভিনিউ গ্রোথ', value: '২০০', unit: '%+ YoY', icon: TrendingUp, color: 'from-purple-500 to-purple-700' },
  { label: 'নেট রেভিনিউ মার্জিন', value: 'উন্নতিশীল', unit: '', icon: BarChart3, color: 'from-rose-500 to-rose-700' },
];

const timeline = [
  { year: '২০২০', title: 'প্রতিষ্ঠা', description: 'নাগাদফাস্ট যাত্রা শুরু — ৫ জনের ছোট টিম নিয়ে', icon: Rocket },
  { year: '২০২১', title: '১,০০০ মার্চেন্ট', description: 'প্রথম বছরেই ১,০০০+ মার্চেন্ট অনবোর্ড', icon: Store },
  { year: '২০২২', title: '১০,০০০ মার্চেন্ট, সিরিজ A', description: 'দ্রুত বৃদ্ধি ও প্রথম ফান্ডিং রাউন্ড সম্পন্ন', icon: Banknote },
  { year: '২০২৩', title: '৬৪ জেলায় কভারেজ', description: 'সারা বাংলাদেশ কভারেজ ও AI রুট অপটিমাইজেশন', icon: Globe },
  { year: '২০২৪', title: '১.৫ কোটি পার্সেল', description: 'প্রফিটেবিলিটি অর্জন ও ১.৫ কোটি পার্সেল মাইলফলক', icon: Zap },
  { year: '২০২৫', title: '৫০,০০০ মার্চেন্ট টার্গেট', description: '৫০,০০০ মার্চেন্ট ও নতুন ভার্টিক্যাল এক্সপ্যানশন', icon: Layers },
];

const sisterConcerns = [
  { name: 'নাগাদমার্ট', nameEn: 'NagadMart', icon: ShoppingCart, description: 'ই-কমার্স মার্কেটপ্লেস — বাংলাদেশের সবচেয়ে দ্রুত বর্ধনশীল অনলাইন শপিং প্ল্যাটফর্ম', color: 'from-emerald-500 to-emerald-700' },
  { name: 'নাগাদএক্সপ্রেস', nameEn: 'NagadXpress', icon: Zap, description: 'এক্সপ্রেস ডেলিভারি — ২ ঘন্টায় ঢাকায় ডেলিভারি গ্যারান্টি', color: 'from-[#F26522] to-[#C41E3A]' },
  { name: 'নাগাদ প্রেস', nameEn: 'Nagad Press', icon: Newspaper, description: 'মিডিয়া ও প্রকাশনা — লজিস্টিক্স ইন্ডাস্ট্রির খবর ও বিশ্লেষণ', color: 'from-blue-500 to-blue-700' },
  { name: 'নাগাদ নিউজ ২৪', nameEn: 'Nagad News 24', icon: Globe, description: 'নিউজ পোর্টাল — ২৪/৭ বাংলা নিউজ ও কারেন্ট অ্যাফেয়ার্স', color: 'from-rose-500 to-rose-700' },
  { name: 'নাগাদ রিয়েল এস্টেট', nameEn: 'Nagad Real Estate', icon: Building2, description: 'রিয়েল এস্টেট — আবাসন ও কমার্শিয়াল প্রপার্টি সমাধান', color: 'from-amber-500 to-amber-700' },
];

/* ──────────────── Component ──────────────── */

export default function InvestorPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const marketRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const sisterRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const heroInView = useInView(heroRef, { once: true, margin: '-80px' });
  const marketInView = useInView(marketRef, { once: true, margin: '-80px' });
  const modelInView = useInView(modelRef, { once: true, margin: '-80px' });
  const metricsInView = useInView(metricsRef, { once: true, margin: '-80px' });
  const timelineInView = useInView(timelineRef, { once: true, margin: '-80px' });
  const sisterInView = useInView(sisterRef, { once: true, margin: '-80px' });
  const contactInView = useInView(contactRef, { once: true, margin: '-80px' });

  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    amount: '',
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
        body: JSON.stringify({ ...formData, type: 'investor', plan: 'investor' }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'আপনার তথ্য সফলভাবে জমা হয়েছে!');
        setFormData({ name: '', organization: '', email: '', phone: '', amount: '', message: '' });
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
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-80 h-80 bg-[#F26522]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#C41E3A]/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 route-pattern opacity-25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-6 hover:bg-[#F26522]/15">
              <TrendingUp className="mr-1.5 h-3.5 w-3.5" />
              ইনভেস্টর রিলেশনস
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-6 leading-tight">
              নাগাদফাস্টে <span className="text-gradient">বিনিয়োগের সুযোগ</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
              বাংলাদেশের দ্রুততম বর্ধনশীল লজিস্টিক্স প্ল্যাটফর্মে বিনিয়োগ করুন —
              ২০০%+ বার্ষিক প্রবৃদ্ধি ও ১.৫ কোটি+ পার্সেল ডেলিভারির সাফল্যের সাথে।
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] text-white shadow-xl rounded-xl px-8 py-5 text-base font-semibold hover:shadow-[#F26522]/30 transition-all"
                onClick={() => contactRef.current?.scrollIntoView({ behavior: 'smooth' })}
              >
                <HandCoins className="mr-2 h-4 w-4" />
                বিনিয়োগের জন্য আবেদন করুন
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 rounded-xl px-8 py-5 text-base font-semibold"
                onClick={() => metricsRef.current?.scrollIntoView({ behavior: 'smooth' })}
              >
                <BarChart3 className="mr-2 h-4 w-4" />
                মেট্রিক্স দেখুন
              </Button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto">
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

      {/* ═══════ Section 2: Market Opportunity ═══════ */}
      <section ref={marketRef} className="py-20 sm:py-28 relative route-pattern">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={marketInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <Globe className="mr-1.5 h-3.5 w-3.5" />
              মার্কেট অপর্চুনিটি
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              বিশাল <span className="text-gradient">বাজারের</span> সম্ভাবনা
            </h2>
            <p className="text-muted-foreground text-lg">
              বাংলাদেশের ই-কমার্স মার্কেট ২৫%+ CAGR হারে বর্ধনশীল — নাগাদফাস্ট এই সুযোগ কাজে লাগাচ্ছে
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {marketStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={marketInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              >
                <Card className="h-full border-border/60 hover:shadow-xl hover:border-[#F26522]/20 hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl sm:text-4xl font-extrabold text-gradient mb-1">{stat.value}</div>
                    <div className="text-sm font-semibold text-foreground mb-1">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* TAM/SAM/SOM Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={marketInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 max-w-3xl mx-auto"
          >
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid grid-cols-3">
                  <div className="bg-[#F26522]/5 p-6 text-center border-r border-border/30">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">TAM</div>
                    <div className="text-xl sm:text-2xl font-extrabold text-foreground">৳১,০০,০০০ কোটি</div>
                    <div className="text-xs text-muted-foreground mt-1">মোট সম্ভাব্য বাজার</div>
                  </div>
                  <div className="bg-[#F26522]/10 p-6 text-center border-r border-border/30">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">SAM</div>
                    <div className="text-xl sm:text-2xl font-extrabold text-foreground">৳২০,০০০ কোটি</div>
                    <div className="text-xs text-muted-foreground mt-1">সেবাযোগ্য বাজার</div>
                  </div>
                  <div className="bg-[#F26522]/15 p-6 text-center">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">SOM</div>
                    <div className="text-xl sm:text-2xl font-extrabold text-gradient">৳১,৫০০ কোটি</div>
                    <div className="text-xs text-muted-foreground mt-1">আমাদের লক্ষ্য বাজার</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 3: Business Model ═══════ */}
      <section ref={modelRef} className="py-20 sm:py-28 bg-background relative">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={modelInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <PieChart className="mr-1.5 h-3.5 w-3.5" />
              বিজনেস মডেল
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              ডাইভার্সিফাইড <span className="text-gradient">রেভিনিউ স্ট্রিম</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              একাধিক রেভিনিউ সোর্স থেকে স্থিতিশীল ও টেকসই আয়
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 mb-12">
            {revenueStreams.map((stream, i) => (
              <motion.div
                key={stream.title}
                initial={{ opacity: 0, y: 20 }}
                animate={modelInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
              >
                <Card className="h-full border-border/60 hover:shadow-xl hover:border-[#F26522]/20 hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F26522]/10 to-[#C41E3A]/5 text-[#F26522] shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <stream.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-lg font-bold text-foreground">{stream.title}</h3>
                          <Badge className="bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 font-bold text-sm">
                            {stream.percentage}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{stream.description}</p>
                        {/* Visual bar */}
                        <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={modelInView ? { width: stream.percentage } : {}}
                            transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                            className="h-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Unit Economics Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={modelInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="border-border/50 bg-gradient-to-br from-[#F26522]/5 to-[#C41E3A]/5">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 text-center">ইউনিট ইকোনমিক্স</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-extrabold text-gradient">৳৮৫</div>
                    <div className="text-xs text-muted-foreground mt-1">গড় রেভিনিউ/পার্সেল</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-extrabold text-gradient">৳৬২</div>
                    <div className="text-xs text-muted-foreground mt-1">গড় খরচ/পার্সেল</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-extrabold text-gradient">৳২৩</div>
                    <div className="text-xs text-muted-foreground mt-1">গড় কন্ট্রিবিউশন/পার্সেল</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 4: Key Metrics Dashboard ═══════ */}
      <section ref={metricsRef} className="py-20 sm:py-28 relative route-pattern">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={metricsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <BarChart3 className="mr-1.5 h-3.5 w-3.5" />
              কী মেট্রিক্স
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              পারফরম্যান্স <span className="text-gradient">ড্যাশবোর্ড</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              নাগাদফাস্টের প্রধান ব্যবসায়িক সূচকাংক
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {keyMetrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={metricsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              >
                <Card className="h-full border-border/60 hover:shadow-xl hover:border-[#F26522]/20 hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${metric.color} text-white shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <metric.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl sm:text-3xl font-extrabold text-foreground">{metric.value}</span>
                          <span className="text-sm text-muted-foreground font-medium">{metric.unit}</span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-0.5">{metric.label}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 5: Growth Timeline ═══════ */}
      <section ref={timelineRef} className="py-20 sm:py-28 bg-background relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#F26522]/3 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <Rocket className="mr-1.5 h-3.5 w-3.5" />
              গ্রোথ জার্নি
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              আমাদের <span className="text-gradient">সাফল্যের পথচলা</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              ২০২০ থেকে ২০২৫ — একটি ছোট টিম থেকে দেশের সবচেয়ে বড় লজিস্টিকস প্ল্যাটফর্ম
            </p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#F26522] via-[#C41E3A] to-[#F26522]/20" />

            <div className="space-y-8 sm:space-y-0">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
                  className={`relative flex items-start gap-5 sm:gap-0 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  } ${i < timeline.length - 1 ? 'sm:mb-12' : ''}`}
                >
                  {/* Content - left side on desktop */}
                  <div className={`hidden sm:flex sm:w-1/2 ${i % 2 === 0 ? 'justify-end pr-8' : 'justify-start pl-8'}`}>
                    <Card className="border-border/50 hover:shadow-lg hover:border-[#F26522]/20 transition-all max-w-sm w-full">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="font-bold text-sm border-[#F26522]/30 text-[#F26522]">
                            {item.year}
                          </Badge>
                        </div>
                        <h3 className="text-base font-bold text-foreground mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Center dot */}
                  <div className="relative z-10 shrink-0">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#F26522] to-[#C41E3A] flex items-center justify-center shadow-lg shadow-[#F26522]/20 border-4 border-background">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>

                  {/* Content - right side on desktop (empty for desktop) */}
                  <div className={`hidden sm:flex sm:w-1/2 ${i % 2 === 0 ? 'justify-start pl-8' : 'justify-end pr-8'}`} />

                  {/* Mobile content */}
                  <div className="sm:hidden flex-1 min-w-0 pl-2">
                    <Badge variant="outline" className="font-bold text-xs border-[#F26522]/30 text-[#F26522] mb-2">
                      {item.year}
                    </Badge>
                    <h3 className="text-base font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 6: Sister Concerns ═══════ */}
      <section ref={sisterRef} className="py-20 sm:py-28 relative route-pattern">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={sisterInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20 mb-4">
              <Layers className="mr-1.5 h-3.5 w-3.5" />
              সিস্টার কনসার্ন
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4">
              নাগাদ <span className="text-gradient">ইকোসিস্টেম</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              একাধিক ভার্টিক্যালে সমন্বিত ব্যবসায়িক ইকোসিস্টেম
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {sisterConcerns.map((sc, i) => (
              <motion.div
                key={sc.name}
                initial={{ opacity: 0, y: 20 }}
                animate={sisterInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              >
                <Card className="h-full border-border/60 hover:shadow-xl hover:border-[#F26522]/20 hover:-translate-y-1 transition-all duration-300 group cursor-default">
                  <CardContent className="p-6">
                    {/* Logo-like header */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${sc.color} text-white shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <sc.icon className="h-7 w-7" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{sc.name}</h3>
                        <p className="text-xs text-muted-foreground">{sc.nameEn}</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{sc.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ Section 7: Investment CTA ═══════ */}
      <section ref={contactRef} className="py-20 sm:py-28 tracking-bar-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-[#F26522]/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#C41E3A]/5 blur-3xl" />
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
              বিনিয়োগ সম্পর্কে <span className="text-gradient">বিস্তারিত জানতে</span> চান?
            </h2>
            <p className="text-lg text-white/60">
              আমাদের ইনভেস্টর রিলেশনস টিম আপনার সাথে যোগাযোগ করবে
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
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">নাম *</label>
                      <Input
                        required
                        placeholder="আপনার পুরো নাম"
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">সংস্থা *</label>
                      <Input
                        required
                        placeholder="সংস্থা/ফান্ডের নাম"
                        value={formData.organization}
                        onChange={(e) => setFormData((p) => ({ ...p, organization: e.target.value }))}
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
                        placeholder="you@fund.com"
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
                    <label className="text-sm font-medium text-white/70 mb-1.5 block">বিনিয়োগের পরিমাণ</label>
                    <Input
                      placeholder="যেমন: ৫ কোটি - ১০ কোটি টাকা"
                      value={formData.amount}
                      onChange={(e) => setFormData((p) => ({ ...p, amount: e.target.value }))}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#F26522]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white/70 mb-1.5 block">বার্তা</label>
                    <Textarea
                      placeholder="আপনার বিনিয়োগের আগ্রহ বা প্রশ্ন লিখুন..."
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
                    {submitting ? 'জমা হচ্ছে...' : 'বিনিয়োগের আগ্রহ জানান'}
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