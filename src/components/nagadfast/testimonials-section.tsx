'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'রাকিব হাসান',
    company: 'ফ্যাশনহাব বিডি',
    content: 'নাগাদফাস্ট ব্যবহার করার পর আমাদের ডেলিভারি স্পিড ৪০% বেড়েছে। COD সেটেলমেন্ট এখন ২৪ ঘন্টার মধ্যে।',
    rating: 5,
    role: 'প্রতিষ্ঠাতা, ই-কমার্স',
    color: 'from-[#F26522] to-[#D4541A]',
  },
  {
    name: 'ফারহানা আক্তার',
    company: 'টেকশপ বিডি',
    content: 'API ইন্টিগ্রেশন অনেক সহজ ছিল। আমাদের অর্ডার ম্যানেজমেন্ট সিস্টেমের সাথে পারফেক্টলি কাজ করে।',
    rating: 5,
    role: 'CTO, টেক স্টার্টআপ',
    color: 'from-[#C41E3A] to-[#A01830]',
  },
  {
    name: 'মাহমুদুল হক',
    company: 'বইবাজার.কম',
    content: 'সারা দেশে ৬৪ জেলায় ডেলিভারি — এটাই আমাদের জন্য সবচেয়ে বড় সুবিধা। কাস্টমার সন্তুষ্টি অনেক বেড়েছে।',
    rating: 5,
    role: 'ম্যানেজিং ডিরেক্টর',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'তানভীর আহমেদ',
    company: 'ফুডপান্ডা',
    content: 'রিয়েল-টাইম ট্র্যাকিং সিস্টেম চমৎকার। আমাদের কাস্টমাররা এখন প্রতিটি মুহূর্তে তাদের অর্ডার ট্র্যাক করতে পারে।',
    rating: 4,
    role: 'অপারেশন হেড',
    color: 'from-emerald-500 to-green-600',
  },
  {
    name: 'নাজমুন নাহার',
    company: 'গ্রিনমার্ট',
    content: 'পার্সেল ড্যামেজ রেট প্রায় শূন্য। প্যাকেজিং গাইডলাইন এবং হ্যান্ডলিং সিস্টেম অনেক ভালো।',
    rating: 5,
    role: 'সিইও, গ্রোসারি',
    color: 'from-[#F26522] to-[#C41E3A]',
  },
  {
    name: 'ইমরান খান',
    company: 'শার্ট ফ্যাক্টরি',
    content: 'এন্টারপ্রাইজ প্ল্যানে আমরা কাস্টম রিপোর্ট, ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার এবং প্রায়োরিটি সাপোর্ট পাই।',
    rating: 5,
    role: 'ডিরেক্টর, ফ্যাশন',
    color: 'from-[#C41E3A] to-[#A01830]',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-muted/50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            গ্রাহকদের মতামত
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            আমাদের গ্রাহকরা <span className="text-gradient">কী বলেন</span>
          </h2>
          <p className="text-lg text-muted-foreground">১০,০০০+ মার্চেন্টের বিশ্বাস অর্জন করেছি</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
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
              <p className="text-sm text-foreground leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t">
                <div
                  className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shadow-md shrink-0`}
                >
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-foreground truncate">{t.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}