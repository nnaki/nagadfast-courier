'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { toast } from 'sonner';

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
const contactMethods = [
  {
    icon: Phone,
    title: 'হটলাইন',
    value: '+৮৮০ ১৭৭৭-০২০৪৭৫',
    desc: 'যেকোনো সময় কল করুন',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Mail,
    title: 'ইমেইল',
    value: 'info@nagadfast.com',
    desc: '১২ ঘন্টার মধ্যে রিপ্লাই',
    color: 'bg-[#C41E3A]/10 text-[#C41E3A]',
  },
  {
    icon: MapPin,
    title: 'অফিস',
    value: 'House # 29, Road # 35, Sector # 07, Uttara, Dhaka 1230',
    desc: 'প্রধান কার্যালয়',
    color: 'bg-emerald-500/10 text-emerald-600',
  },
  {
    icon: Clock,
    title: 'সময়সূচী',
    value: 'শনিবার-বৃহস্পতিবার, সকাল ৯টা - রাত ৯টা',
    desc: 'শুক্রবার বন্ধ',
    color: 'bg-amber-500/10 text-amber-600',
  },
];

const subjectOptions = [
  'সাধারণ জিজ্ঞাসা',
  'মার্চেন্ট সম্পর্কে',
  'পার্সেল সমস্যা',
  'পেমেন্ট সমস্যা',
  'অন্যান্য',
];

const faqs = [
  {
    q: 'পার্সেল ট্র্যাকিং কীভাবে করব?',
    a: 'আমাদের ওয়েবসাইটের হোমপেজে ট্র্যাকিং আইডি দিয়ে সহজেই পার্সেল ট্র্যাক করতে পারবেন। এছাড়া মার্চেন্ট ড্যাশবোর্ড থেকেও সকল পার্সেলের লাইভ স্ট্যাটাস দেখতে পাবেন। SMS নোটিফিকেশনের মাধ্যমেও আপডেট পাবেন।',
  },
  {
    q: 'COD সেটেলমেন্ট কতদিনে হয়?',
    a: 'সাধারণত ডেলিভারি থেকে ২৪-৪৮ ঘন্টার মধ্যে COD সেটেলমেন্ট প্রক্রিয়া সম্পন্ন হয়। ব্যাংক ট্রান্সফারে ১-২ কার্যদিবস এবং মোবাইল ব্যাংকিংয়ে একই দিনে পেমেন্ট পাবেন।',
  },
  {
    q: 'পার্সেল রিটার্ন করতে চাইলে কী করব?',
    a: 'রিটার্ন রিকোয়েস্ট মার্চেন্ট ড্যাশবোর্ড থেকে করতে পারবেন। রিটার্ন পার্সেল ঢাকা হাবে এসে পৌঁছানোর ২৪ ঘন্টার মধ্যে মার্চেন্টের কাছে ফেরত পাঠানো হয়।',
  },
  {
    q: 'মার্চেন্ট একাউন্ট খুলতে কী লাগে?',
    a: 'মার্চেন্ট একাউন্ট খুলতে লাগবে: বৈধ NID বা ট্রেড লাইসেন্স, ব্যাংক অ্যাকাউন্ট, মোবাইল নম্বর এবং একটি পিকআপ ঠিকানা। অনলাইনে আবেদন করলে ২৪ ঘন্টার মধ্যে ভেরিফিকেশন সম্পন্ন হয়।',
  },
  {
    q: 'ডেলিভারি চার্জ কীভাবে হিসাব হয়?',
    a: 'ডেলিভারি চার্জ নির্ভর করে ওজন, জেলা এবং ডেলিভারি টাইপের উপর। আমাদের শিপিং ক্যালকুলেটর ব্যবহার করে সহজেই আনুমানিক খরচ হিসাব করতে পারবেন। ঢাকার ভেতরে সর্বনিম্ন ৬০ টাকা থেকে শুরু।',
  },
  {
    q: 'কোন এলাকায় ডেলিভারি দেওয়া হয়?',
    a: 'আমরা বাংলাদেশের সব ৬৪টি জেলায় ডেলিভারি সেবা প্রদান করি। ঢাকার ভেতরে সেম-ডে ডেলিভারি এবং অন্যান্য জেলায় নেক্সট ডে ও রেগুলার ডেলিভারি পাওয়া যায়।',
  },
  {
    q: 'পার্সেল কত ওজন পর্যন্ত পাঠাতে পারব?',
    a: 'সাধারণ কুরিয়ারে ৫ কেজি পর্যন্ত পার্সেল পাঠাতে পারবেন। এর বেশি ওজনের জন্য আমাদের হেভি কার্গো সার্ভিস ব্যবহার করতে পারবেন যা ৫০ কেজি পর্যন্ত সাপোর্ট করে।',
  },
  {
    q: 'ফ্র্যাগিল/ভঙ্গুর পণ্য পাঠানো যাবে?',
    a: 'হ্যাঁ, আমাদের প্যাকেজিং সার্ভিস ব্যবহার করে ফ্র্যাগিল পণ্য নিরাপদে পাঠাতে পারবেন। বাবল র্যাপ, ফোম প্যাডিং সহ বিশেষ প্যাকেজিং সুবিধা আছে। ভঙ্গুর পণ্যের জন্য অতিরিক্ত যত্ন নেওয়া হয়।',
  },
];

const supportChannels = [
  {
    icon: MessageCircle,
    title: 'লাইভ চ্যাট',
    desc: 'যেকোনো সময় চ্যাট করুন',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Phone,
    title: 'হটলাইন',
    desc: '২৪/৭ কল সেন্টার',
    color: 'bg-[#C41E3A]/10 text-[#C41E3A]',
  },
  {
    icon: Mail,
    title: 'ইমেইল',
    desc: '১২ ঘন্টার মধ্যে রিপ্লাই',
    color: 'bg-emerald-500/10 text-emerald-600',
  },
];

/* ──────────────── component ──────────────── */
export default function ContactPage() {
  const navigate = useAppStore((s) => s.navigate);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error('সকল আবশ্যক ফিল্ড পূরণ করুন');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('আপনার বার্তা সফলভাবে পাঠানো হয়েছে!');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        toast.error('বার্তা পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
      }
    } catch {
      toast.error('নেটওয়ার্ক ত্রুটি। পরে আবার চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  };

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
            যোগাযোগ
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-6"
          >
            যোগাযোগ <span className="text-gradient">করুন</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            আমরা সবসময় আপনার সেবায় প্রস্তুত
          </motion.p>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ CONTACT METHODS ═══════ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {contactMethods.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <Card className="h-full hover:shadow-lg hover:border-primary/20 transition-all text-center">
                  <CardContent className="p-6">
                    <div className={`h-12 w-12 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-4`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm font-medium text-foreground/90 mb-1">{item.value}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ CONTACT FORM + MAP ═══════ */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="মেসেজ পাঠান"
            title="আমাদের একটি <span class='text-gradient'>বার্তা</span> পাঠান"
          />
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">নাম *</Label>
                      <Input
                        id="name"
                        placeholder="আপনার পূর্ণ নাম"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="email">ইমেইল *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="example@email.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">ফোন নম্বর</Label>
                        <Input
                          id="phone"
                          placeholder="+৮৮০ ১XXXXXXXXX"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">বিষয় *</Label>
                      <Select
                        value={form.subject}
                        onValueChange={(val) => setForm({ ...form, subject: val })}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="বিষয় নির্বাচন করুন" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjectOptions.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">বার্তা *</Label>
                      <Textarea
                        id="message"
                        placeholder="আপনার বার্তা লিখুন..."
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full font-bold text-base"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />
                          পাঠানো হচ্ছে...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="h-4 w-4" />
                          বার্তা পাঠান
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map / Office info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col gap-6"
            >
              <Card className="flex-1 overflow-hidden">
                <div className="relative h-64 sm:h-72 bg-gradient-to-br from-primary/10 via-muted to-[#C41E3A]/10 route-pattern">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                        <MapPin className="h-8 w-8 text-primary" />
                      </div>
                      <p className="text-sm font-bold text-foreground">প্রধান কার্যালয়</p>
                      <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                        House # 29, Road # 35, Sector # 07
                        <br />
                        Uttara, Dhaka 1230, Bangladesh
                      </p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">অফিস সময়</p>
                        <p className="text-sm text-muted-foreground">
                          শনিবার - বৃহস্পতিবার: সকাল ৯:০০ - রাত ৯:০০
                        </p>
                        <p className="text-sm text-muted-foreground">শুক্রবার: বন্ধ</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">ফোন</p>
                        <p className="text-sm text-muted-foreground">+৮৮০ ১৭৭৭-০২০৪৭৫</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">ইমেইল</p>
                        <p className="text-sm text-muted-foreground">info@nagadfast.com</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-6 font-semibold"
                    onClick={() =>
                      window.open(
                        'https://maps.google.com/?q=House+29+Road+35+Sector+07+Uttara+Dhaka',
                        '_blank',
                        'noopener'
                      )
                    }
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    গুগল ম্যাপে দেখুন
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ FAQ ═══════ */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="সাধারণ জিজ্ঞাসা"
            title="বারবার জিজ্ঞাসিত <span class='text-gradient'>প্রশ্ন</span>"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <Card>
              <CardContent className="p-4 sm:p-6">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, i) => (
                    <AccordionItem key={i} value={`faq-${i}`}>
                      <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground hover:no-underline hover:text-primary">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ SUPPORT CHANNELS ═══════ */}
      <section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="সাপোর্ট"
            title="আমাদের <span class='text-gradient'>সাপোর্ট চ্যানেল</span>"
            subtitle="আপনার সুবিধার্থে বিভিন্ন মাধ্যমে সাপোর্ট পাওয়া যায়"
          />
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {supportChannels.map((ch, i) => (
              <motion.div
                key={ch.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
              >
                <Card className="text-center hover:shadow-lg hover:border-primary/20 transition-all h-full">
                  <CardContent className="p-6 flex flex-col items-center">
                    <div className={`h-14 w-14 rounded-2xl ${ch.color} flex items-center justify-center mb-4`}>
                      <ch.icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-1">{ch.title}</h3>
                    <p className="text-sm text-muted-foreground">{ch.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Social media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center mt-12"
          >
            <p className="text-sm font-semibold text-foreground mb-4">সোশ্যাল মিডিয়ায় আমাদের ফলো করুন</p>
            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 font-medium"
                onClick={() => window.open('https://facebook.com/nagadfast', '_blank', 'noopener')}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 font-medium"
                onClick={() => window.open('https://instagram.com/nagadfast', '_blank', 'noopener')}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                Instagram
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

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
              মার্চেন্ট হিসেবে শুরু করুন
            </h2>
            <p className="text-white/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              আজই নিবন্ধন করুন এবং বাংলাদেশের সবচেয়ে দ্রুত কুরিয়ার সেবা উপভোগ করুন
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold text-base px-8"
                onClick={() => navigate('merchant')}
              >
                মার্চেন্ট রেজিস্ট্রেশন
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-bold text-base px-8"
                onClick={() => navigate('pricing')}
              >
                প্রাইসিং দেখুন
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}