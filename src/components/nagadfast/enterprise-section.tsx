'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Building2,
  Database,
  Shield,
  Webhook,
  Brain,
  Globe,
  ArrowRight,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'sonner';

const capabilities = [
  {
    icon: Database,
    title: 'Mother DB + Catalog Sync',
    description: 'One canonical data store. Product saved once, synced everywhere — NagadMart, Facebook Shop, Google Shopping, TikTok.',
  },
  {
    icon: Webhook,
    title: 'API-First Architecture',
    description: '66+ microservices connected via Kafka event bus. Mobile, web, and partner systems — all consume the same API.',
  },
  {
    icon: Shield,
    title: 'Zero-Trust Security',
    description: 'Every API call authenticated. No "internal network trust." One service compromised ≠ system compromised.',
  },
  {
    icon: Brain,
    title: '17+ AI Modules',
    description: 'Fraud detection, route optimization, demand prediction, sentiment analysis — all running in real-time.',
  },
  {
    icon: Globe,
    title: 'Offline-First Mobile',
    description: 'Rider & merchant apps work without internet. Auto-sync when connection returns. Built for Bangladesh reality.',
  },
  {
    icon: Building2,
    title: 'Full ERP Integration',
    description: 'Connect with your existing SAP, Oracle, or custom ERP. Webhook + API gateway for bidirectional data flow.',
  },
];

const enterpriseBenefits = [
  'Custom SLA with financial penalties',
  'Dedicated infrastructure (VPC isolation)',
  'White-label merchant portal',
  'Multi-currency settlement support',
  'Custom AI model training on your data',
  '24/7 dedicated support team',
  'Quarterly business reviews with leadership',
  'Regulatory compliance (BB, BFIU ready)',
];

export default function EnterpriseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, type: 'enterprise', plan: 'enterprise' }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      } else {
        toast.error('Something went wrong.');
      }
    } catch {
      toast.error('Network error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enterprise" ref={ref} className="py-20 sm:py-28 bg-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,oklch(0.68_0.19_50/0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,oklch(0.55_0.22_25/0.08),transparent_60%)]" />
        <div className="absolute inset-0 map-pattern opacity-10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="px-4 py-1.5 text-sm font-semibold bg-white/10 text-white border-white/20 mb-4 hover:bg-white/15">
            <Building2 className="mr-1.5 h-3.5 w-3.5" />
            Enterprise Grade
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Built for Enterprises That
            <span className="bg-gradient-to-r from-[oklch(0.85_0.15_75)] to-[oklch(0.7_0.15_65)] bg-clip-text text-transparent"> Move Fast</span>
          </h2>
          <p className="text-lg text-white/60">
            From 4-layer stack architecture to 66+ microservices — the same infrastructure powering 
            Bangladesh&apos;s largest logistics operation is available for your enterprise.
          </p>
        </motion.div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-20">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
            >
              <Card className="h-full bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group cursor-default">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.68_0.19_50/0.2)] to-[oklch(0.55_0.22_25/0.1)] text-[oklch(0.85_0.15_75)] mb-4 group-hover:scale-110 transition-transform">
                    <cap.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{cap.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{cap.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA + Form */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
              What You Get
            </h3>
            <div className="space-y-3">
              {enterpriseBenefits.map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-center gap-3 text-white/70"
                >
                  <CheckCircle2 className="h-5 w-5 text-[oklch(0.75_0.15_70)] shrink-0" />
                  <span className="text-sm sm:text-base">{benefit}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-white/40 text-sm mb-2 uppercase tracking-wider font-semibold">Architecture Overview</p>
              <div className="flex flex-wrap gap-2">
                {['L1 Experience', 'L2 Business', 'L3 Intelligence', 'L4 Infrastructure'].map((layer, i) => (
                  <Badge key={layer} variant="outline" className="border-white/20 text-white/70 text-xs">
                    {layer}
                  </Badge>
                ))}
                <Badge className="bg-[oklch(0.68_0.19_50/0.2)] text-[oklch(0.85_0.15_75)] border-[oklch(0.68_0.19_50/0.3)] text-xs">
                  66+ Microservices
                </Badge>
                <Badge className="bg-[oklch(0.55_0.22_25/0.2)] text-[oklch(0.85_0.15_75)] border-[oklch(0.55_0.22_25/0.3)] text-xs">
                  11 Domains
                </Badge>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl font-extrabold text-white mb-1">Request Custom Pricing</h3>
                <p className="text-white/40 text-sm mb-6">Our enterprise team will respond within 4 business hours.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">Full Name *</label>
                      <Input
                        required
                        placeholder="আপনার নাম"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)]"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-white/70 mb-1.5 block">Email *</label>
                        <Input
                          required
                          type="email"
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)]"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-white/70 mb-1.5 block">Phone</label>
                        <Input
                          placeholder="01XXXXXXXXX"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">Company *</label>
                      <Input
                        required
                        placeholder="কোম্পানির নাম"
                        value={formData.company}
                        onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-white/70 mb-1.5 block">Requirements</label>
                      <Textarea
                        placeholder="Describe your enterprise needs..."
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)]"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    size="lg"
                    className="w-full bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] text-white shadow-xl rounded-xl font-semibold py-5 hover:shadow-[oklch(0.68_0.19_50/0.4)] transition-shadow"
                  >
                    {submitting ? 'Submitting...' : 'Get Enterprise Proposal'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}