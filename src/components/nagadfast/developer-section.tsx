'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Code2,
  Terminal,
  Webhook,
  BookOpen,
  Shield,
  Zap,
  ArrowRight,
  Copy,
  Check,
  Send,
  Blocks,
  Cpu,
  Globe,
} from 'lucide-react';
import { toast } from 'sonner';

const apiEndpoints = [
  { method: 'POST', path: '/v1/parcels', desc: 'Create a new parcel shipment', color: 'bg-emerald-500' },
  { method: 'GET', path: '/v1/parcels/:id/tracking', desc: 'Get real-time tracking data', color: 'bg-blue-500' },
  { method: 'POST', path: '/v1/webhooks', desc: 'Register webhook endpoints', color: 'bg-emerald-500' },
  { method: 'GET', path: '/v1/merchants/:id/analytics', desc: 'Fetch merchant analytics', color: 'bg-blue-500' },
  { method: 'POST', path: '/v1/settlements/request', desc: 'Request COD settlement', color: 'bg-emerald-500' },
  { method: 'GET', path: '/v1/inventory/:id', desc: 'Get inventory status across hubs', color: 'bg-blue-500' },
];

const devFeatures = [
  { icon: Webhook, title: 'Webhook Events', description: '35+ event types: order.placed, parcel.delivered, payment.settled, rider.assigned — real-time via Kafka.' },
  { icon: Shield, title: 'API Key + OAuth 2.0', description: 'Zero-trust authentication. Scoped permissions, rate limiting, and IP whitelisting.' },
  { icon: Blocks, title: 'SDK & Libraries', description: 'Official SDKs for Node.js, Python, PHP, Java. Type-safe, well-documented, community-maintained.' },
  { icon: Cpu, title: 'Sandbox Environment', description: 'Full sandbox with mock data. Test every endpoint before going live.' },
];

const codeSnippet = `curl -X POST https://api.nagadfast.com.bd/v1/parcels \\
  -H "Authorization: Bearer nf_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "merchant_id": "merch_abc123",
    "recipient": {
      "name": "Rahim Uddin",
      "phone": "+8801712345678",
      "address": "Gulshan-2, Dhaka"
    },
    "items": [{
      "sku": "WIRELESS-BUDS-PRO",
      "qty": 1,
      "price_bdt": 1299
    }],
    "cod_amount": 1299,
    "delivery_type": "same_day"
  }'`;

export default function DeveloperSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [copied, setCopied] = useState(false);
  const [devEmail, setDevEmail] = useState('');

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    toast.success('Code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developers" ref={ref} className="py-20 sm:py-28 bg-foreground relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,oklch(0.68_0.19_50/0.1),transparent_50%)]" />
        <div className="absolute inset-0 map-pattern opacity-5" />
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
            <Terminal className="mr-1.5 h-3.5 w-3.5" />
            Developer Portal
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Build on Top of
            <span className="bg-gradient-to-r from-[oklch(0.85_0.15_75)] to-[oklch(0.7_0.15_65)] bg-clip-text text-transparent"> NagadFast</span>
          </h2>
          <p className="text-lg text-white/60">
            RESTful APIs, 35+ webhook events, SDKs in 4 languages — everything you need to 
            integrate logistics into your platform.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Code + Endpoints */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Code Block */}
            <Card className="bg-white/5 border-white/10 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-[oklch(0.55_0.22_25)]" />
                    <div className="h-3 w-3 rounded-full bg-amber-500" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-xs text-white/40 ml-2">Terminal</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyCode}
                  className="h-7 text-xs text-white/50 hover:text-white hover:bg-white/10"
                >
                  {copied ? <Check className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <CardContent className="p-4 sm:p-5">
                <pre className="text-xs sm:text-sm text-white/70 font-mono overflow-x-auto whitespace-pre leading-relaxed">
                  <code>{codeSnippet}</code>
                </pre>
              </CardContent>
            </Card>

            {/* Endpoint List */}
            <div className="space-y-2">
              {apiEndpoints.map((ep, i) => (
                <motion.div
                  key={ep.path}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer group"
                >
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${ep.color} text-white min-w-[42px] text-center`}>
                    {ep.method}
                  </span>
                  <code className="text-sm text-white/70 font-mono flex-1 truncate">{ep.path}</code>
                  <span className="text-xs text-white/30 hidden sm:block group-hover:text-white/50 transition-colors">{ep.desc}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Features + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            {devFeatures.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/15 transition-all cursor-default">
                  <CardContent className="p-5">
                    <div className="flex gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_50/0.2)] to-[oklch(0.55_0.22_25/0.1)] text-[oklch(0.85_0.15_75)] shrink-0">
                        <feat.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{feat.title}</h4>
                        <p className="text-sm text-white/50 leading-relaxed">{feat.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Sandbox Access CTA */}
            <Card className="bg-gradient-to-br from-[oklch(0.68_0.19_50/0.15)] to-[oklch(0.55_0.22_25/0.1)] border-[oklch(0.68_0.19_50/0.3)] overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-[oklch(0.68_0.19_50/0.2)] flex items-center justify-center shrink-0">
                    <Globe className="h-5 w-5 text-[oklch(0.85_0.15_75)]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Get Sandbox Access</h4>
                    <p className="text-sm text-white/50">Free API keys, 10,000 test requests/month, full documentation.</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="developer@company.com"
                    value={devEmail}
                    onChange={(e) => setDevEmail(e.target.value)}
                    className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)]"
                  />
                  <Button
                    onClick={() => {
                      if (devEmail.includes('@')) {
                        toast.success('Sandbox access link sent to ' + devEmail);
                        setDevEmail('');
                      } else {
                        toast.error('Please enter a valid email');
                      }
                    }}
                    className="bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] text-white shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-auto py-4 border-white/10 text-white/70 hover:text-white hover:bg-white/5 hover:border-white/20 flex-col gap-1"
              >
                <BookOpen className="h-5 w-5 mb-1" />
                <span className="text-sm font-semibold">API Docs</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto py-4 border-white/10 text-white/70 hover:text-white hover:bg-white/5 hover:border-white/20 flex-col gap-1"
              >
                <Code2 className="h-5 w-5 mb-1" />
                <span className="text-sm font-semibold">SDK Downloads</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}