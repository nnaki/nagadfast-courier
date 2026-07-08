'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Package,
  BarChart3,
  Smartphone,
  Globe,
  Shield,
  Zap,
  Check,
  Star,
  Crown,
  Gem,
  ArrowRight,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';

const features = [
  {
    icon: Package,
    title: 'Smart OMS',
    description: 'Order Management System with auto-confirmation, split-ship, and return automation.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time sales analytics, cohort analysis, and predictive revenue forecasting.',
  },
  {
    icon: Smartphone,
    title: 'Merchant App',
    description: 'COD tracking, quick actions, and offline-first mobile app for on-the-go management.',
  },
  {
    icon: Globe,
    title: 'NagadMart Integration',
    description: 'One-click product sync to NagadMart marketplace — reach millions of customers.',
  },
  {
    icon: Shield,
    title: 'Fraud Detection',
    description: 'AI-powered fake order detection with 99.7% accuracy. Zero revenue leakage.',
  },
  {
    icon: Zap,
    title: 'AI Assistant',
    description: 'Your 24/7 AI copilot — from creating campaigns to analyzing customer behavior.',
  },
];

const plans = [
  {
    name: 'Silver',
    icon: Star,
    price: 'Free',
    period: 'forever',
    description: 'For startups testing the waters',
    color: 'from-slate-400 to-slate-500',
    borderColor: 'border-slate-200 hover:border-slate-300',
    popular: false,
    features: [
      'Up to 100 parcels/month',
      'Basic tracking dashboard',
      'Email support',
      'Single user access',
      'Standard delivery (48-72 hrs)',
    ],
  },
  {
    name: 'Gold',
    icon: Crown,
    price: '৳1,499',
    period: '/month',
    description: 'For growing businesses',
    color: 'from-[oklch(0.68_0.19_50)] to-[oklch(0.6_0.2_40)]',
    borderColor: 'border-[oklch(0.68_0.19_50/0.3)] hover:border-[oklch(0.68_0.19_50)]',
    popular: true,
    features: [
      'Up to 5,000 parcels/month',
      'Advanced analytics + AI insights',
      'Priority phone + chat support',
      'Up to 5 team members',
      'Same-day delivery (Dhaka)',
      'NagadMart listing',
      'COD auto-settlement',
    ],
  },
  {
    name: 'Platinum',
    icon: Gem,
    price: '৳4,999',
    period: '/month',
    description: 'For high-volume merchants',
    color: 'from-[oklch(0.55_0.22_25)] to-[oklch(0.5_0.2_20)]',
    borderColor: 'border-[oklch(0.55_0.22_25/0.3)] hover:border-[oklch(0.55_0.22_25)]',
    popular: false,
    features: [
      'Unlimited parcels',
      'Full AI suite (17+ modules)',
      'Dedicated account manager',
      'Unlimited team members',
      'Same-day delivery (all cities)',
      'NagadMart featured listing',
      'API access + webhooks',
      'Custom SLA guarantees',
      'Multi-hub fulfillment',
    ],
  },
];

export default function MerchantSolutions() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', plan: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, type: 'merchant' }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setFormData({ name: '', email: '', phone: '', company: '', plan: '', message: '' });
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="merchant-solutions" ref={ref} className="py-20 sm:py-28 bg-[oklch(0.99_0.005_85)] relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[oklch(0.68_0.19_50/0.04)] blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[oklch(0.55_0.22_25/0.04)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-[oklch(0.68_0.19_50/0.1)] text-[oklch(0.68_0.19_50)] border-[oklch(0.68_0.19_50/0.2)] mb-4">
            <Zap className="mr-1.5 h-3.5 w-3.5" />
            Commerce OS — System er Hridoy
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Everything Your Business Needs to
            <span className="text-gradient"> Ship & Scale</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From order creation to COD settlement — one platform, zero friction. 
            Built by Bangladeshis, for Bangladeshis.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-20">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
            >
              <Card className="h-full border-[oklch(0.92_0.01_80)] bg-white/80 hover:shadow-xl hover:shadow-[oklch(0.68_0.19_50/0.08)] hover:border-[oklch(0.68_0.19_50/0.2)] transition-all group cursor-default">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.68_0.19_50/0.1)] to-[oklch(0.55_0.22_25/0.05)] text-[oklch(0.68_0.19_50)] mb-4 group-hover:scale-110 transition-transform">
                    <feat.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feat.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3">Simple, Transparent Pricing</h3>
          <p className="text-muted-foreground">No hidden fees. No surprise charges. Start free, scale as you grow.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className={`relative rounded-3xl bg-white border-2 ${plan.borderColor} p-6 sm:p-8 transition-all hover:shadow-xl hover:scale-[1.02] ${plan.popular ? 'ring-2 ring-[oklch(0.68_0.19_50)/20] shadow-xl shadow-[oklch(0.68_0.19_50/0.1)]' : 'shadow-md'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] text-white px-4 py-1 font-bold shadow-lg">
                    Most Popular
                  </Badge>
                </div>
              )}
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.color} text-white mb-4`}>
                <plan.icon className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-extrabold text-foreground">{plan.name}</h4>
              <p className="text-sm text-muted-foreground mt-1 mb-4">{plan.description}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full rounded-xl py-5 font-semibold ${plan.popular ? 'bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.6_0.2_40)] text-white shadow-lg shadow-[oklch(0.68_0.19_50/0.3)] hover:shadow-[oklch(0.68_0.19_50/0.5)]' : 'border-[oklch(0.92_0.01_80)]'}`}
                variant={plan.popular ? 'default' : 'outline'}
                onClick={() => setFormData(prev => ({ ...prev, plan: plan.name.toLowerCase() }))}
              >
                {plan.name === 'Silver' ? 'Start Free' : 'Get Started'}
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Demo Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="border-[oklch(0.92_0.01_80)] shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] p-6 sm:p-8 text-white">
              <h3 className="text-2xl font-extrabold mb-2">Book a Free Demo</h3>
              <p className="text-white/80 text-sm sm:text-base">See the full Commerce OS in action. Our team will walk you through every feature.</p>
            </div>
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name *</label>
                    <Input
                      required
                      placeholder="আপনার নাম"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="bg-[oklch(0.99_0.005_85)] border-[oklch(0.92_0.01_80)]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                    <Input
                      required
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="bg-[oklch(0.99_0.005_85)] border-[oklch(0.92_0.01_80)]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                    <Input
                      placeholder="01XXXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="bg-[oklch(0.99_0.005_85)] border-[oklch(0.92_0.01_80)]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">Company</label>
                    <Input
                      placeholder="কোম্পানির নাম"
                      value={formData.company}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      className="bg-[oklch(0.99_0.005_85)] border-[oklch(0.92_0.01_80)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                  <Textarea
                    placeholder="Tell us about your business..."
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="bg-[oklch(0.99_0.005_85)] border-[oklch(0.92_0.01_80)]"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  size="lg"
                  className="w-full bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.6_0.2_40)] hover:from-[oklch(0.65_0.2_48)] hover:to-[oklch(0.55_0.22_30)] text-white shadow-lg shadow-[oklch(0.68_0.19_50/0.3)] rounded-xl font-semibold py-5"
                >
                  {submitting ? 'Submitting...' : 'Book My Free Demo'}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}