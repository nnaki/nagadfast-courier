'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Package, MapPin, Clock, CheckCircle2, Circle, Truck, ArrowRight, RotateCcw } from 'lucide-react';

const trackSteps = [
  { id: 1, label: 'অর্ডার প্লেস হয়েছে', icon: Package, time: '১২ জানু, ১০:৩০ AM', completed: true },
  { id: 2, label: 'পিকআপ সম্পন্ন', icon: Truck, time: '১২ জানু, ২:১৫ PM', completed: true },
  { id: 3, label: 'হাবে পৌঁছেছে', icon: MapPin, time: '১৩ জানু, ৮:০০ AM', completed: true, active: true },
  { id: 4, label: 'ডেলিভারি চলছে', icon: Truck, time: 'প্রত্যাশিত', completed: false },
  { id: 5, label: 'ডেলিভারি সম্পন্ন', icon: CheckCircle2, time: '', completed: false },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function TrackSection() {
  const [trackingId, setTrackingId] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    setIsTracking(true);
    // Simulate loading
    setTimeout(() => {
      setIsTracking(false);
      setShowResult(true);
    }, 1200);
  };

  const handleReset = () => {
    setShowResult(false);
    setTrackingId('');
  };

  return (
    <section className="relative py-20 sm:py-28 route-pattern" id="track">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            আপনার পার্সেল <span className="text-gradient">ট্র্যাক করুন</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            ট্র্যাকিং নম্বর দিন, রিয়েল-টাইমে আপনার পার্সেলের অবস্থান জানুন
          </p>
        </motion.div>

        {/* Input / Result Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative"
        >
          {!showResult ? (
            /* Input View */
            <form onSubmit={handleTrack} className="relative">
              <div className="flex flex-col sm:flex-row gap-3 p-2 bg-card rounded-2xl border border-border shadow-lg shadow-black/[0.03]">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="ট্র্যাকিং নম্বর লিখুন (যেমন: NF-8472910563)"
                    className="h-14 pl-12 pr-4 text-base rounded-xl border-0 bg-muted/50 focus-visible:ring-2 focus-visible:ring-[#F26522]/30"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isTracking || !trackingId.trim()}
                  className="h-14 px-8 bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white rounded-xl font-semibold text-base shrink-0 disabled:opacity-50 transition-all"
                >
                  {isTracking ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Search className="mr-2 h-5 w-5" />
                      ট্র্যাক করুন
                    </>
                  )}
                </Button>
              </div>
            </form>
          ) : (
            /* Result View */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Tracking Summary Card */}
              <div className="bg-card rounded-2xl border border-border shadow-lg shadow-black/[0.03] overflow-hidden">
                {/* Top Bar */}
                <div className="bg-gradient-to-r from-[#F26522] to-[#C41E3A] px-6 py-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <Package className="h-6 w-6 text-white" />
                      <div>
                        <div className="text-white/80 text-sm">ট্র্যাকিং নম্বর</div>
                        <div className="text-white font-bold text-lg">{trackingId || 'NF-8472910563'}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-white animate-pulse" />
                      <span className="text-white font-semibold text-sm">ট্রানজিটে আছে</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Progress bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                      <span>অর্ডার প্লেস</span>
                      <span>ডেলিভারি সম্পন্ন</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '50%' }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] rounded-full"
                      />
                    </div>
                  </div>

                  {/* Timeline Steps */}
                  <div className="relative space-y-0">
                    {trackSteps.map((step, index) => {
                      const isLast = index === trackSteps.length - 1;
                      const StepIcon = step.icon;
                      return (
                        <motion.div
                          key={step.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.12, duration: 0.4 }}
                          className="relative flex gap-4"
                        >
                          {/* Connector Line */}
                          {!isLast && (
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 z-10 ${
                                  step.active
                                    ? 'border-[#F26522] bg-[#F26522]/10 animate-pulse-glow'
                                    : step.completed
                                    ? 'border-emerald-500 bg-emerald-500'
                                    : 'border-border bg-muted'
                                }`}
                              >
                                <StepIcon
                                  className={`h-5 w-5 ${
                                    step.completed
                                      ? 'text-white'
                                      : step.active
                                      ? 'text-[#F26522]'
                                      : 'text-muted-foreground'
                                  }`}
                                />
                              </div>
                              <div
                                className={`w-0.5 flex-1 min-h-[2rem] ${
                                  step.completed ? 'bg-emerald-500' : 'bg-border'
                                }`}
                              />
                            </div>
                          )}
                          {isLast && (
                            <div className="flex flex-col items-center">
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 z-10 ${
                                  step.completed
                                    ? 'border-emerald-500 bg-emerald-500'
                                    : 'border-border bg-muted'
                                }`}
                              >
                                <StepIcon
                                  className={`h-5 w-5 ${
                                    step.completed ? 'text-white' : 'text-muted-foreground'
                                  }`}
                                />
                              </div>
                            </div>
                          )}

                          {/* Step Content */}
                          <div className={`pb-6 ${isLast ? 'pb-0' : ''}`}>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`font-semibold text-sm sm:text-base ${
                                  step.active
                                    ? 'text-[#F26522]'
                                    : step.completed
                                    ? 'text-foreground'
                                    : 'text-muted-foreground'
                                }`}
                              >
                                {step.label}
                              </span>
                              {step.active && (
                                <span className="text-[11px] font-bold text-[#F26522] bg-[#F26522]/10 px-2 py-0.5 rounded-full">
                                  বর্তমান অবস্থান
                                </span>
                              )}
                            </div>
                            {step.time && (
                              <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {step.time}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Estimated Delivery */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="mt-6 p-4 rounded-xl bg-muted/60 border border-border"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-[#F26522]" />
                        <span className="text-sm font-semibold">আনুমানিক ডেলিভারি</span>
                      </div>
                      <span className="text-sm font-bold text-foreground">১৪ জানু, ২০২৫ — সন্ধ্যা ৬:০০ PM এর মধ্যে</span>
                    </div>
                  </motion.div>

                  {/* Map Placeholder */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    className="mt-4 rounded-xl bg-muted/40 border border-border overflow-hidden"
                  >
                    <div className="p-4">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">ডেলিভারি রুট</div>
                      <svg viewBox="0 0 400 120" className="w-full h-auto" fill="none">
                        <defs>
                          <linearGradient id="track-route-grad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#16A34A" />
                            <stop offset="40%" stopColor="#16A34A" />
                            <stop offset="50%" stopColor="#F26522" />
                            <stop offset="100%" stopColor="#E8E0D8" />
                          </linearGradient>
                        </defs>
                        {/* Route line */}
                        <path d="M40 60 Q100 30 160 55 Q220 80 280 50 Q340 20 370 40" stroke="url(#track-route-grad)" strokeWidth="3" strokeDasharray="8 4" strokeLinecap="round" fill="none" />
                        {/* Origin */}
                        <circle cx="40" cy="60" r="6" fill="#16A34A" />
                        <text x="40" y="82" textAnchor="middle" fontSize="9" fontWeight="600" fill="#6B7280">ঢাকা</text>
                        {/* Current position */}
                        <circle cx="280" cy="50" r="8" fill="#F26522" fillOpacity="0.2">
                          <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="280" cy="50" r="5" fill="#F26522" />
                        <text x="280" y="72" textAnchor="middle" fontSize="9" fontWeight="700" fill="#F26522">চট্টগ্রাম হাব</text>
                        {/* Destination */}
                        <circle cx="370" cy="40" r="5" fill="none" stroke="#E8E0D8" strokeWidth="2" strokeDasharray="3 2" />
                        <text x="370" y="62" textAnchor="middle" fontSize="9" fontWeight="600" fill="#A8A29E">গন্তব্য</text>
                      </svg>
                    </div>
                  </motion.div>

                  {/* New Tracking Button */}
                  <div className="mt-6 text-center">
                    <Button
                      variant="outline"
                      onClick={handleReset}
                      className="rounded-xl px-6 h-11 font-semibold border-border hover:bg-muted group"
                    >
                      <RotateCcw className="mr-2 h-4 w-4 group-hover:-rotate-180 transition-transform duration-500" />
                      নতুন ট্র্যাকিং
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}