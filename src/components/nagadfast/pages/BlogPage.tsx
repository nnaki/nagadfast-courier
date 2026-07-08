'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  ArrowRight,
  Clock,
  User,
  BookOpen,
  TrendingUp,
  Package,
  Monitor,
  Briefcase,
  Newspaper,
  Truck,
  Route,
  ShoppingCart,
  Warehouse,
  RotateCcw,
  MapPin,
  Leaf,
  Smartphone,
  Sparkles,
  Mail,
  Send,
} from 'lucide-react';

/* ─── Data ─── */

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
}

const featuredPost: BlogPost = {
  id: 0,
  title: '২০২৫ সালে বাংলাদেশের ই-কমার্স লজিস্টিক্স: ট্রেন্ড ও প্রেডিকশন',
  excerpt: 'এই বছর বাংলাদেশের ই-কমার্স লজিস্টিক্স সেক্টরে বড় পরিবর্তন আসছে। AI-চালিত রুট অপটিমাইজেশন, সেম-ডে ডেলিভারি এক্সপ্যানশন এবং গ্রিন লজিস্টিক্স নিয়ে বিস্তারিত আলোচনা করা হয়েছে।',
  category: 'ই-কমার্স',
  author: 'নাগাদফাস্ট টিম',
  date: '১৫ মে, ২০২৫',
  readTime: '৮ মিনিট পড়া',
  icon: TrendingUp,
  gradient: 'from-orange-500 to-red-500',
};

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'AI দিয়ে কীভাবে ডেলিভারি রুট অপটিমাইজ করছে নাগাদফাস্ট',
    excerpt: 'মেশিন লার্নিং অ্যালগরিদম ব্যবহার করে রিয়েল-টাইমে সেরা ডেলিভারি রুট নির্ধারণ করছি আমরা।',
    category: 'টেকনোলজি',
    author: 'নাগাদফাস্ট টিম',
    date: '১২ মে, ২০২৫',
    readTime: '১০ মিনিট',
    icon: Route,
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    id: 2,
    title: 'COD ব্যবসার জন্য ৫টি গুরুত্বপূর্ণ টিপস',
    excerpt: 'ক্যাশ অন ডেলিভারি ব্যবসাকে লাভজনক করতে এই ৫টি কৌশল মেনে চলুন।',
    category: 'ব্যবসা',
    author: 'নাগাদফাস্ট টিম',
    date: '১০ মে, ২০২৫',
    readTime: '৫ মিনিট',
    icon: Briefcase,
    gradient: 'from-emerald-500 to-green-600',
  },
  {
    id: 3,
    title: 'ঢাকার ভিতরে সেম-ডে ডেলিভারি: কীভাবে কাজ করে',
    excerpt: 'সকালে অর্ডার, বিকালে ডেলিভারি — ঢাকার সেম-ডে ডেলিভারির পেছনের পুরো প্রক্রিয়া।',
    category: 'লজিস্টিক্স',
    author: 'নাগাদফাস্ট টিম',
    date: '৮ মে, ২০২৫',
    readTime: '৭ মিনিট',
    icon: Truck,
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    id: 4,
    title: 'ছোট ব্যবসার জন্য সেরা কুরিয়ার সার্ভিস কীভাবে বেছে নেবেন',
    excerpt: 'নতুন ই-কমার্স ব্যবসায়িদের জন্য কুরিয়ার সার্ভিস বাছাইয়ের সম্পূর্ণ গাইড।',
    category: 'ই-কমার্স',
    author: 'নাগাদফাস্ট টিম',
    date: '৫ মে, ২০২৫',
    readTime: '৬ মিনিট',
    icon: ShoppingCart,
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 5,
    title: 'নাগাদফাস্টের নতুন ওয়্যারহাউজ ম্যানেজমেন্ট সিস্টেম',
    excerpt: 'নতুন ওয়্যারহাউজ সিস্টেমে ইনভেন্টরি ম্যানেজমেন্ট এখন আরও দ্রুত ও নির্ভুল।',
    category: 'কোম্পানি নিউজ',
    author: 'নাগাদফাস্ট টিম',
    date: '৩ মে, ২০২৫',
    readTime: '৪ মিনিট',
    icon: Warehouse,
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 6,
    title: 'রিটার্ন ম্যানেজমেন্ট: ই-কমার্স ব্যবসার চ্যালেঞ্জ',
    excerpt: 'রিটার্ন পার্সেল হ্যান্ডেলিং কীভাবে ই-কমার্স ব্যবসার লাভজনকতা বাড়ায়।',
    category: 'ই-কমার্স',
    author: 'নাগাদফাস্ট টিম',
    date: '১ মে, ২০২৫',
    readTime: '৮ মিনিট',
    icon: RotateCcw,
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 7,
    title: '৬৪ জেলায় ডেলিভারি: লজিস্টিক্স চ্যালেঞ্জ ও সমাধান',
    excerpt: 'বাংলাদেশের ৬৪ জেলায় ডেলিভারি নিশ্চিত করতে আমরা কী কী চ্যালেঞ্জের মোকাবেলা করি।',
    category: 'লজিস্টিক্স',
    author: 'নাগাদফাস্ট টিম',
    date: '২৮ এপ্রিল, ২০২৫',
    readTime: '১২ মিনিট',
    icon: MapPin,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 8,
    title: 'গ্রিন লজিস্টিক্স: পরিবেশবান্ধব ডেলিভারির ভবিষ্যৎ',
    excerpt: 'ইলেকট্রিক ভেহিকেল ও সাসটেইনেবল প্যাকেজিংয়ে নাগাদফাস্টের উদ্যোগ।',
    category: 'টেকনোলজি',
    author: 'নাগাদফাস্ট টিম',
    date: '২৫ এপ্রিল, ২০২৫',
    readTime: '৬ মিনিট',
    icon: Leaf,
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 9,
    title: 'নাগাদফাস্ট অ্যাপ ৩.০: নতুন ফিচার ও আপডেট',
    excerpt: 'নতুন UI, রিয়েল-টাইম ট্র্যাকিং ও আরও অনেক ফিচার নিয়ে এলো অ্যাপ ৩.০।',
    category: 'কোম্পানি নিউজ',
    author: 'নাগাদফাস্ট টিম',
    date: '২২ এপ্রিল, ২০২৫',
    readTime: '৫ মিনিট',
    icon: Smartphone,
    gradient: 'from-indigo-500 to-blue-600',
  },
];

const categories = ['সকল', 'লজিস্টিক্স', 'ই-কমার্স', 'টেকনোলজি', 'ব্যবসা', 'কোম্পানি নিউজ'] as const;

const categoryColors: Record<string, string> = {
  'লজিস্টিক্স': 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
  'ই-কমার্স': 'bg-pink-100 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-300 dark:border-pink-800',
  'টেকনোলজি': 'bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-950/40 dark:text-cyan-300 dark:border-cyan-800',
  'ব্যবসা': 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
  'কোম্পানি নিউজ': 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-800',
};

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

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('সকল');
  const [email, setEmail] = useState('');

  const filteredPosts = activeCategory === 'সকল'
    ? blogPosts
    : blogPosts.filter(p => p.category === activeCategory);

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
          <div className="absolute top-20 right-1/3 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-10 left-1/4 w-[300px] h-[300px] rounded-full bg-red-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary border-primary/20 mb-6">
              <BookOpen className="mr-1.5 h-3.5 w-3.5" />
              নাগাদফাস্ট ব্লগ
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-foreground mb-4 leading-tight"
          >
            লজিস্টিক্স, ই-কমার্স ও{' '}
            <span className="text-gradient">ব্যবসার সর্বশেষ আপডেট</span>
          </motion.h1>
        </div>
      </section>

      <div className="section-divider" />

      {/* ─── Featured Post ─── */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="mb-12 sm:mb-16">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-primary/10 text-primary border-primary/20 mb-4">
              <Newspaper className="mr-1.5 h-3.5 w-3.5" />
              ফিচার্ড পোস্ট
            </Badge>
          </motion.div>

          <motion.div variants={fadeUp} custom={1}>
            <Card className="overflow-hidden glass-card border-border/50 group cursor-pointer hover:shadow-xl hover:shadow-primary/5 transition-all duration-500">
              <div className="flex flex-col lg:flex-row">
                {/* Gradient thumbnail */}
                <div className={`relative lg:w-2/5 h-56 sm:h-72 lg:h-auto bg-gradient-to-br ${featuredPost.gradient} shrink-0`}>
                  <div className="absolute inset-0 bg-black/5" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white/20">
                      <featuredPost.icon className="h-24 w-24" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className={`${categoryColors[featuredPost.category]} text-xs font-semibold`}>
                      {featuredPost.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-1.5">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <div>
                    <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all group/btn">
                      সম্পূর্ণ পড়ুন
                      <ArrowRight className="ml-1.5 h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ─── Blog Grid with Filters ─── */}
      <Section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0} className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground">
              সকল <span className="text-gradient">আর্টিকেল</span>
            </h2>
          </motion.div>

          {/* Category filter tabs */}
          <motion.div variants={fadeUp} custom={1} className="mb-8 overflow-x-auto">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="bg-muted/80 border border-border/50 p-1 h-auto flex-wrap gap-1">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm px-3 sm:px-4 py-2 rounded-lg transition-all"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </motion.div>

          {/* Blog posts grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredPosts.map((post, i) => (
              <motion.div key={post.id} variants={fadeUp} custom={i + 2}>
                <Card className="h-full glass-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group cursor-pointer border-border/50 overflow-hidden">
                  {/* Thumbnail */}
                  <div className={`relative h-40 sm:h-44 bg-gradient-to-br ${post.gradient} overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <post.icon className="h-14 w-14 text-white/20 group-hover:text-white/30 group-hover:scale-110 transition-all duration-500" />
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className={`${categoryColors[post.category]} text-xs font-semibold`}>
                        {post.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <CardContent className="p-5 flex flex-col flex-1">
                    <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredPosts.length === 0 && (
              <motion.div variants={fadeUp} custom={1} className="col-span-full text-center py-12">
                <BookOpen className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground">এই ক্যাটাগরিতে কোনো পোস্ট নেই</p>
              </motion.div>
            )}
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ─── Newsletter CTA ─── */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} custom={0}>
            <Card className="overflow-hidden border-border/50">
              <div className="hero-gradient p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
                  <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-red-500/10 blur-3xl" />
                </div>

                <div className="relative max-w-xl mx-auto">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-red-500 text-white mx-auto mb-6">
                    <Mail className="h-8 w-8" />
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground mb-4">
                    নাগাদফাস্ট <span className="text-gradient">নিউজলেটার</span>
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    প্রতি সপ্তাহে লজিস্টিক্স ও ই-কমার্সের সর্বশেষ আপডেট পান
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <Input
                      type="email"
                      placeholder="আপনার ইমেইল দিন"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-background/80 border-border/50 h-12 text-base"
                    />
                    <Button
                      onClick={handleSubscribe}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-6 shrink-0"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      সাবস্ক্রাইব
                    </Button>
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