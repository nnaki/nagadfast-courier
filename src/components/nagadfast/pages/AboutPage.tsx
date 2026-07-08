'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Package,
  Truck,
  Box,
  Warehouse,
  CalendarCheck,
  Banknote,
  LayoutDashboard,
  Radio,
  HeadphonesIcon,
  Store,
  ShoppingBag,
  Newspaper,
  Building,
  ArrowRight,
  Users,
  MapPin,
  CheckCircle2,
  Zap,
  Shield,
  Award,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

/* ──────────────── animation helpers ──────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: 'easeOut' },
  }),
};
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

function Section({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`py-16 sm:py-24 relative ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

function SectionHeading({
  tag,
  title,
  subtitle,
}: {
  tag?: string;
  title: string;
  subtitle?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
    >
      {tag && (
        <motion.p
          variants={fadeUp}
          className="text-sm font-bold uppercase tracking-widest text-primary mb-3"
        >
          {tag}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} className="text-muted-foreground text-base sm:text-lg leading-relaxed">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

/* ──────────────── data ──────────────── */
const missionVisionValues = [
  {
    icon: Target,
    title: 'মিশন',
    color: 'bg-primary/10 text-primary',
    text: 'বাংলাদেশের প্রতিটি মানুষের কাছে দ্রুত ও নির্ভরযোগ্য ডেলিভারি সেবা পৌঁছে দেওয়া। আমরা বিশ্বাস করি লজিস্টিকস একটি মৌলিক অধিকার এবং প্রযুক্তির মাধ্যমে এটি সবার জন্য সহজলভ্য হওয়া উচিত।',
  },
  {
    icon: Eye,
    title: 'ভিশন',
    color: 'bg-[#C41E3A]/10 text-[#C41E3A]',
    text: 'দক্ষিণ এশিয়ার সবচেয়ে উদ্ভাবনী লজিস্টিকস প্ল্যাটফর্ম হিসেবে প্রতিষ্ঠিত হওয়া। AI ও অটোমেশন দিয়ে কুরিয়ার শিল্পে বিশ্বমানের সেবা প্রদান করা আমাদের লক্ষ্য।',
  },
  {
    icon: Heart,
    title: 'মূল্যবোধ',
    color: 'bg-green-500/10 text-green-600',
    text: 'গ্রাহক-কেন্দ্রিকতা, স্বচ্ছতা, উদ্ভাবন, দায়িত্বশীলতা, টিমওয়ার্ক — এই পাঁচটি মূল্যবোধ আমাদের প্রতিটি সিদ্ধান্তকে পরিচালিত করে।',
  },
];

const stats = [
  { value: '১.৫ কোটি+', label: 'পার্সেল ডেলিভারি', icon: Package },
  { value: '১০,০০০+', label: 'সক্রিয় মার্চেন্ট', icon: Store },
  { value: '৮,৯২০+', label: 'রাইডার', icon: Truck },
  { value: '৬৪/৬৪', label: 'জেলায় কভারেজ', icon: MapPin },
  { value: '১২৭+', label: 'হাব ও ডেলিভারি পয়েন্ট', icon: Building },
  { value: '৯৯.৯৯%', label: 'সিস্টেম আপটাইম', icon: Shield },
];

const team = [
  {
    name: 'মো: আরিফ হোসেন',
    title: 'ফাউন্ডার ও সিইও',
    bio: '১৫+ বছরের অভিজ্ঞতা। লজিস্টিকস ও টেক ইন্ডাস্ট্রিতে নেতৃত্ব দিয়ে নাগাদফাস্ট প্রতিষ্ঠা করেছেন।',
    initials: 'আর',
    color: 'bg-primary text-white',
  },
  {
    name: 'ফারহানা আক্তার',
    title: 'সিটিও',
    bio: 'প্রাক্তন গ্রাব ও পাঠাও ইঞ্জিনিয়ার। AI-পাওয়ার্ড প্ল্যাটফর্ম আর্কিটেকচারে বিশেষজ্ঞ।',
    initials: 'ফ',
    color: 'bg-[#C41E3A] text-white',
  },
  {
    name: 'তানভীর আহমেদ',
    title: 'সিওও',
    bio: 'লজিস্টিকস অপারেশনস এক্সপার্ট। ৫০০০+ রাইডার নেটওয়ার্ক সফলভাবে পরিচালনার অভিজ্ঞতা।',
    initials: 'ত',
    color: 'bg-emerald-600 text-white',
  },
  {
    name: 'সাদিয়া রহমান',
    title: 'সিএমও',
    bio: 'গ্রাহক অভিজ্ঞতা ও মার্কেটিং বিশেষজ্ঞ। ব্র্যান্ড স্ট্র্যাটেজি ও গ্রোথ হ্যাকিংয়ে দক্ষ।',
    initials: 'স',
    color: 'bg-amber-600 text-white',
  },
];

const services = [
  {
    icon: Package,
    title: 'ই-কমার্স ডেলিভারি',
    desc: 'রিয়েল-টাইম ট্র্যাকিংসহ ই-কমার্স পার্সেল ডেলিভারি। সেম-ডে, নেক্সট ডে ও রেগুলার সার্ভিস আছে।',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Truck,
    title: 'পিক অ্যান্ড ড্রপ',
    desc: 'যেকোনো ডকুমেন্ট বা পার্সেল দ্রুত পিকআপ ও ডেলিভারি সেবা। অন-ডিমান্ড বুকিং সুবিধা।',
    color: 'bg-[#C41E3A]/10 text-[#C41E3A]',
  },
  {
    icon: Box,
    title: 'প্যাকেজিং',
    desc: 'পেশাদার প্যাকেজিং সলিউশন। ফ্র্যাগিল আইটেম থেকে বড় পণ্য — সব ধরনের প্যাকেজিং সুবিধা।',
    color: 'bg-emerald-500/10 text-emerald-600',
  },
  {
    icon: Warehouse,
    title: 'ওয়্যারহাউজিং',
    desc: 'আধুনিক ওয়্যারহাউজ ও ফুলফিলমেন্ট সেবা। ইনভেন্টরি ম্যানেজমেন্ট ও অর্ডার প্রসেসিং সহ।',
    color: 'bg-amber-500/10 text-amber-600',
  },
];

const features = [
  { icon: CalendarCheck, text: 'দৈনিক পিকআপ, কোনো সীমাবদ্ধতা নেই' },
  { icon: Banknote, text: 'ক্যাশ অন ডেলিভারি (COD)' },
  { icon: Zap, text: 'দ্রুত পেমেন্ট সার্ভিস (ক্যাশ, ব্যাংক, মোবাইল ব্যাংকিং)' },
  { icon: LayoutDashboard, text: 'অনলাইন ম্যানেজমেন্ট (ড্যাশবোর্ড)' },
  { icon: Radio, text: 'রিয়েল-টাইম ট্র্যাকিং' },
  { icon: HeadphonesIcon, text: '২৪/৭ কাস্টমার সার্ভিস' },
];

const sisterConcerns = [
  { name: 'নাগাদমার্ট', desc: 'E-commerce Marketplace', icon: ShoppingBag, color: 'bg-primary/10 text-primary' },
  { name: 'নাগাদএক্সপ্রেস', desc: 'Express Delivery', icon: Truck, color: 'bg-[#C41E3A]/10 text-[#C41E3A]' },
  { name: 'নাগাদ প্রেস', desc: 'Media & Publication', icon: Newspaper, color: 'bg-blue-500/10 text-blue-600' },
  { name: 'নাগাদ নিউজ ২৪', desc: 'News Portal', icon: Radio, color: 'bg-emerald-500/10 text-emerald-600' },
  { name: 'নাগাদ রিয়েল এস্টেট', desc: 'Real Estate', icon: Building, color: 'bg-amber-500/10 text-amber-600' },
];

/* ──────────────── component ──────────────── */
export default function AboutPage() {
  const navigate = useAppStore((s) => s.navigate);

  return (
    <main className="min-h-screen">
      {/* ═══════ HERO ═══════ */}
      <section className="hero-gradient route-pattern pt-32 pb-16 sm:pt-40 sm:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-[#C41E3A]/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold uppercase tracking-widest text-primary mb-4"
          >
            আমাদের সম্পর্কে
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-6"
          >
            নাগাদফাস্ট <span className="text-gradient">সম্পর্কে</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-4"
          >
            বাংলাদেশের সবচেয়ে স্মার্ট কুরিয়ার ও লজিস্টিকস প্ল্যাটফর্ম
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base text-muted-foreground/80 italic max-w-xl mx-auto"
          >
            NagadFast — The Promise of Fast, Safe & Reliable Smart Delivery Across the Country
          </motion.p>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ OUR STORY ═══════ */}
      <Section>
        <SectionHeading tag="আমাদের গল্প" title="নাগাদফাস্টের <span class='text-gradient'>যাত্রা</span>" />
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              ২০২০ সালে বাংলাদেশের লজিস্টিকস খাতে বিপ্লব আনতে নাগাদফাস্ট যাত্রা শুরু করে। আমাদের লক্ষ্য ছিল সহজ, দ্রুত এবং নির্ভরযোগ্য কুরিয়ার সেবা পৌঁছে দেওয়া বাংলাদেশের প্রতিটি প্রান্তে।
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              AI-পাওয়ার্ড রুট অপটিমাইজেশন, রিয়েল-টাইম ট্র্যাকিং এবং শক্তিশালী টেকনোলজি আর্কিটেকচার দিয়ে আমরা দেশের কুরিয়ার শিল্পে নতুন মাত্রা যোগ করেছি।
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              আজ আমরা ৬৪ জেলায় সেবা প্রদান করছি, ১০,০০০+ মার্চেন্টের বিশ্বাস অর্জন করেছি এবং ১.৫ কোটিরও বেশি পার্সেল সফলভাবে ডেলিভারি করেছি।
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="rounded-3xl bg-card border p-6 sm:p-8">
              <h3 className="text-lg font-bold text-foreground mb-6">মূল মাইলফলক</h3>
              <div className="space-y-5">
                {[
                  { year: '২০২০', event: 'নাগাদফাস্ট প্রতিষ্ঠা' },
                  { year: '২০২১', event: '১,০০০+ মার্চেন্ট মাইলফলক' },
                  { year: '২০২২', event: '৬৪ জেলায় সম্পূর্ণ কভারেজ' },
                  { year: '২০২৩', event: '১ কোটি পার্সেল ডেলিভারি' },
                  { year: '২০২৪', event: 'AI-পাওয়ার্ড প্ল্যাটফর্ম চালু' },
                  { year: '২০২৫', event: '১.৫ কোটি+ পার্সেল ও ১০,০০০+ মার্চেন্ট' },
                ].map((m, i) => (
                  <div key={m.year} className="flex items-start gap-4">
                    <div className="shrink-0 w-16 text-right">
                      <span className="text-sm font-bold text-primary">{m.year}</span>
                    </div>
                    <div className="relative flex flex-col items-center">
                      <div className="h-2.5 w-2.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      {i < 5 && <div className="w-px h-full bg-border" />}
                    </div>
                    <p className="text-sm text-muted-foreground pb-5">{m.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ MISSION · VISION · VALUES ═══════ */}
      <Section className="bg-muted/30">
        <SectionHeading
          tag="আমাদের লক্ষ্য"
          title="মিশন, ভিশন ও <span class='text-gradient'>মূল্যবোধ</span>"
          subtitle="আমাদের কাজ পরিচালিত হয় স্পষ্ট লক্ষ্য ও দৃঢ় মূল্যবোধ দিয়ে"
        />
        <div className="grid sm:grid-cols-3 gap-6">
          {missionVisionValues.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <Card className="h-full hover:shadow-lg hover:border-primary/20 transition-all">
                <CardContent className="p-6 sm:p-8">
                  <div className={`h-12 w-12 rounded-xl ${item.color} flex items-center justify-center mb-5`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ OUR NUMBERS ═══════ */}
      <Section>
        <SectionHeading tag="সংখ্যায় আমরা" title="আমাদের <span class='text-gradient'>পরিসংখ্যান</span>" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((item, i) => (
            <motion.div
              key={item.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
            >
              <Card className="text-center hover:shadow-lg hover:border-primary/20 transition-all h-full">
                <CardContent className="p-5 sm:p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 mx-auto mb-3">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">
                    {item.value}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">{item.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ LEADERSHIP TEAM ═══════ */}
      <Section className="bg-muted/30">
        <SectionHeading
          tag="লিডারশিপ"
          title="আমাদের <span class='text-gradient'>টিম</span>"
          subtitle="অভিজ্ঞ ও উদ্ভাবনী নেতৃত্ব দিয়ে নাগাদফাস্ট এগিয়ে যাচ্ছে"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <Card className="text-center hover:shadow-lg hover:border-primary/20 transition-all h-full">
                <CardContent className="p-6 sm:p-8 flex flex-col items-center">
                  <div
                    className={`h-20 w-20 rounded-full ${member.color} flex items-center justify-center text-2xl font-bold mb-5`}
                  >
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-3">{member.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SERVICES OVERVIEW ═══════ */}
      <Section>
        <SectionHeading
          tag="সেবাসমূহ"
          title="আমাদের <span class='text-gradient'>সেবাসমূহ</span>"
          subtitle="বিভিন্ন ধরনের ডেলিভারি ও লজিস্টিকস সলিউশন"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <Card className="h-full hover:shadow-lg hover:border-primary/20 transition-all">
                <CardContent className="p-6">
                  <div className={`h-12 w-12 rounded-xl ${svc.color} flex items-center justify-center mb-4`}>
                    <svc.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{svc.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ WHY CHOOSE NAGADFAST ═══════ */}
      <Section className="bg-muted/30">
        <SectionHeading
          tag="কেন আমরা"
          title="কেন <span class='text-gradient'>নাগাদফাস্ট</span> বেছে নেবেন?"
          subtitle="আমাদের অনন্য ফিচারগুলো আমাদের প্রতিযোগীদের থেকে আলাদা করে"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              className="flex items-start gap-4 p-5 rounded-2xl bg-card border hover:shadow-md hover:border-primary/20 transition-all"
            >
              <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground leading-relaxed pt-2">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SISTER CONCERNS ═══════ */}
      <Section>
        <SectionHeading
          tag="আমাদের পরিবার"
          title="সিস্টার <span class='text-gradient'>কনসার্ন</span>"
          subtitle="নাগাদফাস্ট পরিবারের অন্যান্য উদ্যোগ"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {sisterConcerns.map((sc, i) => (
            <motion.div
              key={sc.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
            >
              <Card className="text-center hover:shadow-lg hover:border-primary/20 transition-all h-full">
                <CardContent className="p-5 sm:p-6 flex flex-col items-center">
                  <div className={`h-12 w-12 rounded-xl ${sc.color} flex items-center justify-center mb-4`}>
                    <sc.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-bold text-foreground mb-1">{sc.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {sc.desc}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ═══════ CTA ═══════ */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#C41E3A]" />
        <div className="absolute inset-0 route-pattern opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              নাগাদফাস্টে যোগ দিন
            </h2>
            <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              মার্চেন্ট হিসেবে নিবন্ধন করুন এবং দ্রুত ডেলিভারি সেবা উপভোগ করুন
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold text-base px-8"
                onClick={() => navigate('merchant')}
              >
                মার্চেন্ট হিসেবে যোগ দিন
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-bold text-base px-8"
                onClick={() => navigate('contact')}
              >
                যোগাযোগ করুন
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}