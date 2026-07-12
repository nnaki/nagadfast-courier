'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Smartphone, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { emoji: '📱', label: 'মোবাইল অর্ডার' },
  { emoji: '📍', label: 'লাইভ ট্র্যাকিং' },
  { emoji: '💰', label: 'ইনস্ট্যান্ট পেমেন্ট' },
  { emoji: '🔔', label: 'পুশ নোটিফিকেশন' },
];

export default function AppDownloadSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="bg-foreground text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
                  আমাদের অ্যাপ{' '}
                  <span className="text-primary">ডাউনলোড</span> করুন
                </h2>
                <p className="text-lg text-primary-foreground/60 leading-relaxed max-w-lg">
                  মোবাইলেই সম্পূর্ণ কুরিয়ার ম্যানেজমেন্ট — যেকোনো
                  সময়, যেকোনো জায়গা থেকে
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 px-6 py-5 rounded-2xl text-base font-semibold gap-3 justify-center"
                >
                  <Smartphone className="h-5 w-5" />
                  Google Play থেকে ডাউনলোড
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary/30 text-primary-foreground hover:bg-primary/10 px-6 py-5 rounded-2xl text-base font-semibold gap-3 justify-center"
                >
                  <Smartphone className="h-5 w-5" />
                  App Store থেকে ডাউনলোড
                  <Download className="h-4 w-4" />
                </Button>
              </div>

              {/* Feature highlights */}
              <div className="flex flex-wrap gap-4 sm:gap-6 pt-2">
                {features.map((feat) => (
                  <div
                    key={feat.label}
                    className="flex items-center gap-2 text-sm text-primary-foreground/70"
                  >
                    <span className="text-lg">{feat.emoji}</span>
                    <span className="font-medium">{feat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right side - phone mockup illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end"
            >
              {/* Floating phone mockup */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <div className="w-56 sm:w-64 h-[420px] sm:h-[480px] rounded-[2.5rem] bg-gradient-to-b from-primary/20 to-[#C41E3A]/20 border-2 border-primary/20 p-2 shadow-2xl shadow-primary/10">
                  {/* Phone screen */}
                  <div className="w-full h-full rounded-[2rem] bg-foreground/80 overflow-hidden flex flex-col">
                    {/* Status bar */}
                    <div className="flex items-center justify-between px-5 pt-3 pb-2">
                      <div className="text-xs font-semibold text-primary-foreground/60">
                        ৯:৪১
                      </div>
                      <div className="flex gap-1">
                        <div className="h-1.5 w-3 rounded-sm bg-primary-foreground/30" />
                        <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground/30" />
                      </div>
                    </div>

                    {/* App header */}
                    <div className="px-4 pb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="h-5 w-5 rounded-md bg-primary/20 flex items-center justify-center">
                          <div className="h-2.5 w-2.5 rounded-sm bg-primary" />
                        </div>
                        <span className="text-xs font-bold text-primary-foreground">
                          <span style={{ color: '#F26522' }}>নগদ</span><span style={{ color: '#C41E3A' }}>ফাস্ট</span>
                        </span>
                      </div>
                      <p className="text-lg font-extrabold text-primary-foreground">
                        হ্যালো, রাকিব! 👋
                      </p>
                    </div>

                    {/* Tracking card */}
                    <div className="mx-4 rounded-2xl bg-primary/10 border border-primary/20 p-3 mb-3">
                      <div className="text-[10px] text-primary-foreground/50 mb-1">
                        সর্বশেষ অর্ডার
                      </div>
                      <div className="text-xs font-bold text-primary-foreground mb-1">
                        NF-৮৪৭২৯১
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-primary-foreground/10 overflow-hidden">
                          <div className="h-full w-3/4 rounded-full bg-primary" />
                        </div>
                        <span className="text-[10px] font-semibold text-primary">
                          ৭৫%
                        </span>
                      </div>
                    </div>

                    {/* Quick actions */}
                    <div className="grid grid-cols-2 gap-2 mx-4 mb-3">
                      {[
                        { label: 'নতুন অর্ডার', icon: '📦' },
                        { label: 'ট্র্যাক করুন', icon: '📍' },
                        { label: 'পেমেন্ট', icon: '💰' },
                        { label: 'সাপোর্ট', icon: '💬' },
                      ].map((action) => (
                        <div
                          key={action.label}
                          className="rounded-xl bg-primary-foreground/5 p-2.5 text-center"
                        >
                          <div className="text-base mb-0.5">{action.icon}</div>
                          <div className="text-[10px] font-medium text-primary-foreground/70">
                            {action.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom nav */}
                    <div className="mt-auto border-t border-primary-foreground/10 px-4 py-3">
                      <div className="flex justify-around">
                        {['🏠', '📦', '📍', '👤'].map((icon, idx) => (
                          <div
                            key={idx}
                            className={`text-base ${idx === 0 ? 'text-primary' : 'text-primary-foreground/30'}`}
                          >
                            {icon}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating notification */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                  className="absolute -left-8 sm:-left-14 top-24 rounded-2xl bg-card text-foreground shadow-xl p-3 max-w-[160px] border"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center text-xs">
                      ✅
                    </div>
                    <span className="text-[10px] font-bold">ডেলিভারি সম্পন্ন</span>
                  </div>
                  <p className="text-[9px] text-muted-foreground leading-snug">
                    NF-847291 চট্টগ্রামে ডেলিভার হয়েছে
                  </p>
                </motion.div>

                {/* Floating payment */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                  }}
                  className="absolute -right-6 sm:-right-12 bottom-32 rounded-2xl bg-card text-foreground shadow-xl p-3 max-w-[150px] border"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center text-xs">
                      💸
                    </div>
                    <span className="text-[10px] font-bold">পেমেন্ট সেটেল</span>
                  </div>
                  <p className="text-[9px] text-muted-foreground leading-snug">
                    ৳১২,৫০০ নগদে পাঠানো হয়েছে
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}