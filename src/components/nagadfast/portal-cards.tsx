'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Store, Truck, User, ShieldCheck, Check, ArrowRight } from 'lucide-react';

const portals = [
  {
    title: 'মার্চেন্ট পোর্টাল',
    subtitle: 'Merchant Portal',
    icon: Store,
    color: '#F26522',
    bgLight: 'bg-[#F26522]/10',
    bgDark: 'dark:bg-[#F26522]/15',
    features: ['অর্ডার ম্যানেজমেন্ট', 'রিয়েল-টাইম ট্র্যাকিং', 'COD রিপোর্ট', 'API ইন্টিগ্রেশন'],
    tag: 'জনপ্রিয়',
    tagColor: 'bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20',
  },
  {
    title: 'রাইডার পোর্টাল',
    subtitle: 'Rider Portal',
    icon: Truck,
    color: '#16A34A',
    bgLight: 'bg-emerald-500/10',
    bgDark: 'dark:bg-emerald-500/15',
    features: ['ডেলিভারি অ্যাসাইনমেন্ট', 'রুট অপটিমাইজেশন', 'আয় ট্র্যাকিং', 'অফলাইন সাপোর্ট'],
    tag: 'নতুন',
    tagColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  },
  {
    title: 'কাস্টমার পোর্টাল',
    subtitle: 'Customer Portal',
    icon: User,
    color: '#0891B2',
    bgLight: 'bg-cyan-500/10',
    bgDark: 'dark:bg-cyan-500/15',
    features: ['পার্সেল ট্র্যাকিং', 'ডেলিভারি হিস্ট্রি', 'রেটিং ও রিভিউ', 'সাপোর্ট টিকেট'],
    tag: null,
    tagColor: '',
  },
  {
    title: 'অ্যাডমিন পোর্টাল',
    subtitle: 'Admin Portal',
    icon: ShieldCheck,
    color: '#7C3AED',
    bgLight: 'bg-violet-500/10',
    bgDark: 'dark:bg-violet-500/15',
    features: ['ড্যাশবোর্ড অ্যানালিটিক্স', 'ফ্লিট ম্যানেজমেন্ট', 'HR ম্যানেজমেন্ট', 'ফাইন্যান্স কন্ট্রোল'],
    tag: 'এন্টারপ্রাইজ',
    tagColor: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PortalCards() {
  return (
    <section className="relative py-20 sm:py-28 bg-muted/30">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            আপনার জন্য সঠিক <span className="text-gradient">পোর্টাল</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            আপনি কে? আপনার প্রয়োজন অনুযায়ী সঠিক পোর্টালে প্রবেশ করুন
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <motion.div
                key={portal.title}
                variants={cardVariants}
                className="group relative bg-card rounded-2xl border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Top accent bar */}
                <div className="h-1 w-full" style={{ backgroundColor: portal.color }} />

                <div className="p-5 sm:p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`h-12 w-12 rounded-xl ${portal.bgLight} ${portal.bgDark} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}
                    >
                      <Icon className="h-6 w-6" style={{ color: portal.color }} />
                    </div>
                    {portal.tag && (
                      <Badge variant="outline" className={`text-[11px] font-semibold px-2.5 py-0.5 ${portal.tagColor}`}>
                        {portal.tag}
                      </Badge>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground mb-0.5">{portal.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4">{portal.subtitle}</p>

                  {/* Features */}
                  <ul className="space-y-2.5 mb-6">
                    {portal.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5">
                        <div
                          className="h-5 w-5 rounded-full flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${portal.color}15` }}
                        >
                          <Check className="h-3 w-3" style={{ color: portal.color }} />
                        </div>
                        <span className="text-sm text-muted-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    variant="ghost"
                    className="w-full h-11 font-semibold text-sm justify-center group/btn hover:bg-muted transition-colors rounded-xl"
                    style={{ color: portal.color }}
                  >
                    পোর্টালে প্রবেশ
                    <ArrowRight className="ml-1.5 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}