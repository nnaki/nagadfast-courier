'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Clock, Truck, Banknote, Briefcase, Building2, ArrowRight, HelpCircle } from 'lucide-react';

const services = [
  {
    title: 'সেম-ডে ডেলিভারি',
    subtitle: 'Same Day Delivery',
    icon: Zap,
    price: '৳৬০ থেকে',
    time: '১২ ঘন্টার মধ্যে',
    description: 'ঢাকার ভিতরে একই দিনে পার্সেল ডেলিভারি',
    badge: 'সবচেয়ে দ্রুত',
    badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    iconBg: 'bg-gradient-to-br from-amber-400 to-orange-500',
    popular: false,
  },
  {
    title: 'নেক্সট ডে ডেলিভারি',
    subtitle: 'Next Day Delivery',
    icon: Clock,
    price: '৳৪৫ থেকে',
    time: '২৪ ঘন্টার মধ্যে',
    description: 'সারা দেশে পরের দিন ডেলিভারি',
    badge: null,
    badgeColor: '',
    iconBg: 'bg-gradient-to-br from-[#F26522] to-[#C41E3A]',
    popular: false,
  },
  {
    title: 'রেগুলার ডেলিভারি',
    subtitle: 'Regular Delivery',
    icon: Truck,
    price: '৳৩৫ থেকে',
    time: '৪৮-৭২ ঘন্টা',
    description: 'সাশ্রয়ী মূল্যে সারা বাংলাদেশে ডেলিভারি',
    badge: null,
    badgeColor: '',
    iconBg: 'bg-gradient-to-br from-emerald-400 to-emerald-600',
    popular: false,
  },
  {
    title: 'COD কালেকশন',
    subtitle: 'COD Collection',
    icon: Banknote,
    price: '১.৫% চার্জ',
    time: '২৪ ঘন্টায় সেটেলমেন্ট',
    description: 'বিকাশ, নগদ ও ব্যাংকে দ্রুত পেমেন্ট সেটেলমেন্ট',
    badge: 'জনপ্রিয়',
    badgeColor: 'bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20',
    iconBg: 'bg-gradient-to-br from-[#F26522] to-[#C41E3A]',
    popular: true,
  },
  {
    title: 'এসএমই সলিউশন',
    subtitle: 'SME Solution',
    icon: Briefcase,
    price: 'কাস্টম প্যাকেজ',
    time: 'অনুযায়ী',
    description: 'ছোট ব্যবসার জন্য সম্পূর্ণ কুরিয়ার সমাধান',
    badge: null,
    badgeColor: '',
    iconBg: 'bg-gradient-to-br from-cyan-400 to-cyan-600',
    popular: false,
  },
  {
    title: 'এন্টারপ্রাইজ সলিউশন',
    subtitle: 'Enterprise Solution',
    icon: Building2,
    price: 'কাস্টম প্রাইসিং',
    time: 'SLA গ্যারান্টি',
    description: 'বড় কর্পোরেট গ্রাহকদের জন্য ডেডিকেটেড সলিউশন',
    badge: 'প্রিমিয়াম',
    badgeColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400 border-violet-200 dark:border-violet-800',
    iconBg: 'bg-gradient-to-br from-violet-500 to-purple-600',
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesSection() {
  return (
    <section className="relative py-20 sm:py-28" id="services">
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
            আমাদের ডেলিভারি <span className="text-gradient">সার্ভিস</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            প্রতিটি প্রয়োজনের জন্য সঠিক সমাধান
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className="group relative bg-card rounded-2xl border border-border p-6 sm:p-7 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                {/* Badge */}
                {service.badge && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className={`text-[11px] font-bold px-2.5 py-0.5 ${service.badgeColor}`}>
                      {service.badge}
                    </Badge>
                  </div>
                )}

                {/* Icon Circle */}
                <div className={`h-14 w-14 rounded-2xl ${service.iconBg} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-1">{service.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{service.subtitle}</p>

                {/* Price */}
                <div className="text-2xl font-extrabold text-primary mb-2">{service.price}</div>

                {/* Time Badge */}
                <Badge variant="secondary" className="text-xs font-semibold mb-4 bg-muted text-muted-foreground hover:bg-muted">
                  <Clock className="mr-1 h-3 w-3" />
                  {service.time}
                </Badge>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>

                {/* CTA line */}
                <div className="mt-5 pt-4 border-t border-border">
                  <button className="text-sm font-semibold text-primary hover:text-[#C41E3A] transition-colors flex items-center gap-1.5 group/link">
                    বিস্তারিত জানুন
                    <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 sm:mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 sm:p-8 bg-card rounded-2xl border border-border shadow-sm">
            <div className="h-12 w-12 rounded-full bg-[#F26522]/10 flex items-center justify-center shrink-0">
              <HelpCircle className="h-6 w-6 text-[#F26522]" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-foreground">কোন সার্ভিসটি আপনার জন্য?</h3>
              <p className="text-sm text-muted-foreground mt-0.5">আমাদের সাথে কথা বলুন, আপনার ব্যবসার জন্য সেরা সমাধান খুঁজে বের করুন</p>
            </div>
            <Button className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white rounded-xl font-semibold px-6 h-11 shrink-0 shadow-lg shadow-[#F26522]/20 transition-all">
              কথা বলুন
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}