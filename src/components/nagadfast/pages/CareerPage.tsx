'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Building2,
  HeartPulse,
  GraduationCap,
  Laptop,
  TrendingUp,
  Users,
  Mail,
  Phone,
  Send,
  Flame,
  PartyPopper,
  Presentation,
  Truck,
  Sparkles,
} from 'lucide-react';

/* ─── Data ─── */

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: 'ফুল-টাইম' | 'পার্ট-টাইম' | 'কন্ট্র্যাক্ট';
  salary: string;
  posted: string;
  hot: boolean;
}

const departments = ['সকল', 'ইঞ্জিনিয়ারিং', 'অপারেশনস', 'সেলস', 'মার্কেটিং', 'ফাইন্যান্স', 'HR'] as const;

const jobs: Job[] = [
  { id: 1, title: 'সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার (React/Next.js)', department: 'ইঞ্জিনিয়ারিং', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳80K - ৳120K', posted: '১ দিন আগে', hot: true },
  { id: 2, title: 'রিয়াক্ট নেটিভ ডেভেলপার', department: 'ইঞ্জিনিয়ারিং', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳60K - ৳90K', posted: '৩ দিন আগে', hot: false },
  { id: 3, title: 'অপারেশনস ম্যানেজার', department: 'অপারেশনস', location: 'ঢাকা/চট্টগ্রাম', type: 'ফুল-টাইম', salary: '৳50K - ৳70K', posted: '২ দিন আগে', hot: false },
  { id: 4, title: 'জোনাল অপারেশনস হেড', department: 'অপারেশনস', location: 'চট্টগ্রাম', type: 'ফুল-টাইম', salary: '৳60K - ৳80K', posted: '৫ দিন আগে', hot: true },
  { id: 5, title: 'B2B সেলস ম্যানেজার', department: 'সেলস', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳40K - ৳60K + কমিশন', posted: '১ সপ্তাহ আগে', hot: false },
  { id: 6, title: 'ডিজিটাল মার্কেটিং এক্সিকিউটিভ', department: 'মার্কেটিং', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳25K - ৳40K', posted: '৪ দিন আগে', hot: false },
  { id: 7, title: 'ফাইন্যান্স অ্যানালিস্ট', department: 'ফাইন্যান্স', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳35K - ৳50K', posted: '৬ দিন আগে', hot: false },
  { id: 8, title: 'HR বিজনেস পার্টনার', department: 'HR', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳45K - ৳65K', posted: '২ দিন আগে', hot: false },
  { id: 9, title: 'QA ইঞ্জিনিয়ার', department: 'ইঞ্জিনিয়ারিং', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳40K - ৳60K', posted: '৩ দিন আগে', hot: false },
  { id: 10, title: 'ডেলিভারি রাইডার (ঢাকা)', department: 'অপারেশনস', location: 'ঢাকা', type: 'ফুল-টাইম', salary: '৳15K - ৳25K + ইনসেন্টিভ', posted: '১ দিন আগে', hot: false },
];

const benefits = [
  { icon: Briefcase, title: 'প্রতিযোগিতামূলক বেতন', description: 'পারফরম্যান্স বোনাসসহ বাজারের সেরা বেতন কাঠামো', emoji: '💰' },
  { icon: HeartPulse, title: 'হেলথ ইন্স্যুরেন্স', description: 'কর্মীদের জন্য স্বাস্থ্য ও জীবন বীমা সুবিধা', emoji: '🏥' },
  { icon: GraduationCap, title: 'লার্নিং ও গ্রোথ', description: 'ট্রেনিং প্রোগ্রাম, স্কিল ডেভেলপমেন্ট ও কোর্স সাপোর্ট', emoji: '📚' },
  { icon: Laptop, title: 'ফ্লেক্সিবল ওয়ার্ক এনভায়রনমেন্ট', description: 'আধুনিক অফিস, হাইব্রিড ওয়ার্ক ও ফ্লেক্সিবল সময়সূচী', emoji: '💻' },
  { icon: TrendingUp, title: 'ক্যারিয়ার প্রগ্রেশন', description: 'স্পষ্ট গ্রোথ পাথ ও ইন্টারনাল প্রমোশন সুযোগ', emoji: '🚀' },
  { icon: Users, title: 'টিম কালচার', description: 'সহযোগিতামূলক, উদ্ভাবনী ও দ্রুতগতির কাজের পরিবেশ', emoji: '🤝' },
];

const lifeCards = [
  { icon: Building2, title: 'আধুনিক অফিস পরিবেশ', subtitle: 'ওপেন ফ্লোর প্ল্যান, মিটিং রুম, ক্যাফেটেরিয়া', gradient: 'from-orange-400 to-red-500' },
  { icon: PartyPopper, title: 'টিম আউটিং ও ইভেন্ট', subtitle: 'মাসিক টিম ডিনার, বার্ষিক ট্রিপ ও সেলিব্রেশন', gradient: 'from-amber-400 to-orange-500' },
  { icon: Presentation, title: 'ট্রেনিং সেশন', subtitle: 'রেগুলার ওয়ার্কশপ, টেক টক ও স্কিল ডেভেলপমেন্ট', gradient: 'from-rose-400 to-pink-500' },
  { icon: Truck, title: 'ডেলিভারি ফ্লিট', subtitle: '১০০০+ রাইডারের শক্তিশালী ডেলিভারি নেটওয়ার্ক', gradient: 'from-red-400 to-red-600' },
];

/* ─── Animation helpers ─── */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ─── Component ─── */

export default function CareerPage() {
  const [activeDept, setActiveDept] = useState('সকল');
  const [email, setEmail] = useState('');

  const filteredJobs = activeDept === 'সকল'
    ? jobs
    : jobs.filter(j => j.department === activeDept);

  const handleSubscribe = () => {
    if (email) {
      setEmail('');
    }
  };

  return (
    <main className="min-h-screen">
      {/* ─── Hero ─── */}
      <section className="hero-gradient route-pattern relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-red-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary border-primary/20 mb-6">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              আমরা নিয়োগ করছি
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground mb-4 leading-tight"
          >
            নাগাদফাস্টে আপনার{' '}
            <span className="text-gradient">ক্যারিয়ার শুরু করুন</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            বাংলাদেশের সবচেয়ে দ্রুত বর্ধনশীল লজিস্টিকস স্টার্টআপে যোগ দিন
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-10"
          >
            {[
              { value: '৮,৯২০+', label: 'রাইডার' },
              { value: '৫০০+', label: 'অফিস স্টাফ' },
              { value: '৮', label: 'বিভাগে কাজ' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-extrabold text-gradient">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ─── Why Work Here ─── */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-12 sm:mb-16">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary border-primary/20 mb-4">
              কেন নাগাদফাস্ট?
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground">
              কেন আমাদের সাথে <span className="text-gradient">কাজ করবেন</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {benefits.map((b, i) => (
              <motion.div key={b.title} variants={fadeUp} custom={i + 1}>
                <Card className="h-full glass-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group border-border/50">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-red-500/10 text-primary text-xl group-hover:scale-110 transition-transform duration-300">
                        <b.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-foreground mb-1">{b.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ─── Open Positions ─── */}
      <Section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-10 sm:mb-14">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary border-primary/20 mb-4">
              <Briefcase className="mr-1.5 h-3.5 w-3.5" />
              খোলা পজিশন
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground">
              বর্তমানে <span className="text-gradient">নিয়োগ চলছে</span>
            </h2>
          </motion.div>

          {/* Department filter tabs */}
          <motion.div variants={fadeUp} custom={1} className="mb-8 overflow-x-auto">
            <Tabs value={activeDept} onValueChange={setActiveDept}>
              <TabsList className="bg-muted/80 border border-border/50 p-1 h-auto flex-wrap gap-1">
                {departments.map((dept) => (
                  <TabsTrigger
                    key={dept}
                    value={dept}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm px-3 sm:px-4 py-2 rounded-lg transition-all"
                  >
                    {dept}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>

          {/* Job cards */}
          <div className="grid gap-4 max-w-4xl mx-auto">
            {filteredJobs.map((job, i) => (
              <motion.div key={job.id} variants={fadeUp} custom={i + 2}>
                <Card className="glass-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group border-border/50">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                            {job.title}
                          </h3>
                          {job.hot && (
                            <Badge className="bg-red-500 text-white text-xs px-2 py-0.5 border-0">
                              <Flame className="mr-1 h-3 w-3" />
                              হট
                            </Badge>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                          <Badge variant="secondary" className="text-xs font-medium bg-primary/10 text-primary border-primary/20">
                            {job.department}
                          </Badge>
                          <Badge variant="outline" className="text-xs text-muted-foreground">
                            <MapPin className="mr-1 h-3 w-3" />
                            {job.location}
                          </Badge>
                          <Badge variant="outline" className="text-xs text-muted-foreground">
                            <Clock className="mr-1 h-3 w-3" />
                            {job.type}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <span className="font-semibold text-primary">{job.salary}</span>
                          <span className="text-muted-foreground">{job.posted}</span>
                        </div>
                      </div>

                      <Button className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground group-hover:shadow-lg group-hover:shadow-primary/20 transition-all">
                        আবেদন করুন
                        <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredJobs.length === 0 && (
              <motion.div variants={fadeUp} custom={1} className="text-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground">এই বিভাগে বর্তমানে কোনো খোলা পজিশন নেই</p>
              </motion.div>
            )}
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ─── Life at NagadFast ─── */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-12 sm:mb-16">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary border-primary/20 mb-4">
              <Users className="mr-1.5 h-3.5 w-3.5" />
              আমাদের কাজের পরিবেশ
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground">
              নাগাদফাস্টে <span className="text-gradient">কর্মজীবন</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {lifeCards.map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                custom={i + 1}
                className="relative overflow-hidden rounded-2xl h-48 sm:h-56 lg:h-64 group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-90 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                <div className="relative h-full flex flex-col justify-end p-5 sm:p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      <card.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{card.title}</h3>
                  </div>
                  <p className="text-sm text-white/80">{card.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ─── CTA: Spontaneous Application ─── */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0}>
            <Card className="overflow-hidden border-border/50">
              <div className="hero-gradient p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
                  <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-red-500/10 blur-3xl" />
                </div>

                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-red-500 text-white mx-auto mb-6">
                    <Send className="h-8 w-8" />
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
                    আপনার পছন্দের পজিশন খুঁজে পাচ্ছেন না?
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                    স্পন্টেনিয়াস আবেদন করুন — আপনার CV পাঠিয়ে দিন আমাদের
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8">
                      <Mail className="mr-2 h-5 w-5" />
                      careers@nagadfast.com
                    </Button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" />
                      <span>House # 29, Road # 35, Sector # 07, উত্তরা, ঢাকা ১২৩০</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-4 w-4" />
                      <span>+৮৮০ ১৭XX-XXXXXX</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </Section>
    </main>
  );
}