'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Code2,
  Terminal,
  Key,
  Rocket,
  ArrowRight,
  Copy,
  Check,
  Shield,
  Webhook,
  Zap,
  Package,
  Clock,
  DollarSign,
  ArrowLeft,
  BookOpen,
  Blocks,
  Cpu,
} from 'lucide-react';
import { toast } from 'sonner';

/* ========== Animation Helpers ========== */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function FadeUp({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ========== Code Block with Copy ========== */
function CodeBlock({ code, language = 'bash', label }: { code: string; language?: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('কোড কপি হয়েছে!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-border shadow-lg">
      <div className="flex items-center justify-between px-4 py-2.5 bg-card border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </div>
          {label && <span className="text-xs text-muted-foreground ml-2 font-mono">{label}</span>}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 text-xs text-muted-foreground hover:text-foreground"
        >
          {copied ? <Check className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
          {copied ? 'কপি হয়েছে' : 'কপি'}
        </Button>
      </div>
      <pre className="bg-[#282c34] text-[#abb2bf] p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed font-mono m-0">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ========== Method Badge ========== */
function MethodBadge({ method }: { method: string }) {
  const colorMap: Record<string, string> = {
    GET: 'bg-blue-500',
    POST: 'bg-emerald-500',
    PUT: 'bg-orange-500',
    DELETE: 'bg-red-500',
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white min-w-[42px] text-center ${colorMap[method] || 'bg-gray-500'}`}>
      {method}
    </span>
  );
}

/* ========== Auth Code ========== */
const authCode = `curl -X GET https://api.nagadfast.com/v1/parcels \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`;

/* ========== Create Parcel Request ========== */
const parcelRequest = JSON.stringify(
  {
    recipient_name: 'রহিম উদ্দিন',
    recipient_phone: '+8801712345678',
    recipient_address: 'House 12, Road 5, Dhanmondi, Dhaka',
    recipient_city: 'ঢাকা',
    recipient_zone: 'A',
    parcel_weight: 0.5,
    cod_amount: 1500,
    parcel_type: 'regular',
    note: 'ফ্র্যাজিল, সাবধানে রাখুন',
  },
  null,
  2
);

const parcelResponse = JSON.stringify(
  {
    success: true,
    data: {
      tracking_code: 'NF-2025-XYZ123',
      status: 'pending_pickup',
      estimated_delivery: '2025-06-01T18:00:00+06:00',
      delivery_charge: 50,
      cod_charge: 22.5,
      total_charge: 72.5,
    },
  },
  null,
  2
);

/* ========== SDK Code Snippets ========== */
const sdkSnippets: Record<string, string> = {
  javascript: `const NagadFast = require('@nagadfast/sdk');

const client = new NagadFast({
  apiKey: process.env.NAGADFAST_API_KEY,
  environment: 'production'
});

const parcel = await client.parcels.create({
  recipient_name: 'রহিম উদ্দিন',
  recipient_phone: '+8801712345678',
  recipient_address: 'House 12, Road 5, Dhanmondi, Dhaka',
  recipient_city: 'ঢাকা',
  cod_amount: 1500,
  parcel_type: 'regular'
});

console.log(parcel.tracking_code);`,

  python: `from nagadfast import NagadFastClient

client = NagadFastClient(
    api_key="your_api_key",
    environment="production"
)

parcel = client.parcels.create(
    recipient_name="রহিম উদ্দিন",
    recipient_phone="+8801712345678",
    recipient_address="House 12, Road 5, Dhanmondi, Dhaka",
    recipient_city="ঢাকা",
    cod_amount=1500,
    parcel_type="regular"
)

print(parcel.tracking_code)`,

  php: `<?php
require 'vendor/autoload.php';

use NagadFast\\Client;
use NagadFast\\Resources\\Parcel;

$client = new Client('your_api_key');

$parcel = $client->parcels->create([
    'recipient_name' => 'রহিম উদ্দিন',
    'recipient_phone' => '+8801712345678',
    'recipient_address' => 'House 12, Road 5, Dhanmondi, Dhaka',
    'recipient_city' => 'ঢাকা',
    'cod_amount' => 1500,
    'parcel_type' => 'regular'
]);

echo $parcel['tracking_code'];`,
};

/* ========== API Endpoints ========== */
const endpoints = [
  { path: '/v1/parcels', method: 'POST', desc: 'নতুন পার্সেল তৈরি' },
  { path: '/v1/parcels', method: 'GET', desc: 'পার্সেল লিস্ট' },
  { path: '/v1/parcels/:id', method: 'GET', desc: 'পার্সেল বিস্তারিত' },
  { path: '/v1/parcels/:id/tracking', method: 'GET', desc: 'ট্র্যাকিং তথ্য' },
  { path: '/v1/parcels/:id/cancel', method: 'POST', desc: 'পার্সেল বাতিল' },
  { path: '/v1/merchants/balance', method: 'GET', desc: 'ব্যালেন্স চেক' },
  { path: '/v1/merchants/settlements', method: 'GET', desc: 'সেটেলমেন্ট হিস্ট্রি' },
  { path: '/v1/webhooks', method: 'POST', desc: 'ওয়েবহুক সেটআপ' },
];

/* ========== Webhook Events ========== */
const webhookEvents = [
  { event: 'parcel.created', desc: 'পার্সেল তৈরি হয়েছে', color: 'bg-emerald-500' },
  { event: 'parcel.picked_up', desc: 'পিকআপ সম্পন্ন', color: 'bg-blue-500' },
  { event: 'parcel.in_transit', desc: 'ট্রানজিটে', color: 'bg-amber-500' },
  { event: 'parcel.delivered', desc: 'ডেলিভারি সম্পন্ন', color: 'bg-emerald-600' },
  { event: 'parcel.returned', desc: 'রিটার্ন হয়েছে', color: 'bg-red-500' },
  { event: 'payment.settled', desc: 'পেমেন্ট সেটেল হয়েছে', color: 'bg-orange-500' },
];

/* ========== Hero Curl Preview ========== */
const heroCurl = `curl -X POST https://api.nagadfast.com/v1/parcels \\
  -H "Authorization: Bearer nf_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"recipient_name": "রহিম", "cod_amount": 1500}'`;

/* ========== Main Component ========== */
export default function DeveloperPage() {
  const navigate = useAppStore((s) => s.navigate);

  return (
    <main className="min-h-screen">
      {/* ===== SECTION 1: Hero ===== */}
      <section className="hero-gradient relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 route-pattern pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <FadeUp>
              <Badge variant="secondary" className="mb-4 px-4 py-1.5">
                <Terminal className="mr-1.5 h-3.5 w-3.5" />
                ডেভেলপার পোর্টাল
              </Badge>
            </FadeUp>
            <FadeUp delay={1}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                <span className="text-gradient">ডেভেলপার API</span> ডকুমেন্টেশন
              </h1>
            </FadeUp>
            <FadeUp delay={2}>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                নাগাদফাস্ট API দিয়ে আপনার প্ল্যাটফর্মে কুরিয়ার সুবিধা যোগ করুন
              </p>
            </FadeUp>
            <FadeUp delay={3}>
              <div className="flex flex-wrap gap-3 justify-center mb-10">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-6"
                  onClick={() => navigate('merchant')}
                >
                  <Key className="mr-2 h-4 w-4" />
                  API কী পান
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-6"
                  onClick={() => {
                    const el = document.getElementById('api-docs');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  ডকুমেন্টেশন দেখুন
                </Button>
              </div>
            </FadeUp>
            <FadeUp delay={4}>
              <div className="max-w-xl mx-auto">
                <CodeBlock code={heroCurl} language="bash" label="Terminal" />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== SECTION 2: Getting Started ===== */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              <span className="text-gradient">শুরু করুন</span> ৩ ধাপে
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              মাত্র কয়েক মিনিটে আপনার প্ল্যাটফর্মে নাগাদফাস্ট কুরিয়ার সুবিধা যোগ করুন
            </p>
          </FadeUp>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />

            <div className="grid md:grid-cols-3 gap-8 md:gap-6">
              {[
                {
                  num: '১',
                  icon: Key,
                  title: 'API কী নিন',
                  desc: 'রেজিস্ট্রেশন করুন এবং ড্যাশবোর্ড থেকে আপনার API কী সংগ্রহ করুন',
                },
                {
                  num: '২',
                  icon: Code2,
                  title: 'ইন্টিগ্রেশন',
                  desc: 'আমাদের REST API বা অফিসিয়াল SDK ব্যবহার করে সহজেই ইন্টিগ্রেট করুন',
                },
                {
                  num: '৩',
                  icon: Rocket,
                  title: 'লাইভ যান',
                  desc: 'স্যান্ডবক্সে পরীক্ষা করুন, তারপর প্রোডাকশনে চালু করুন',
                },
              ].map((step, i) => (
                <FadeUp key={i} delay={i * 2} className="flex flex-col items-center text-center">
                  <div className="relative z-10 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center mb-3 mx-auto">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground max-w-xs">{step.desc}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 3: Authentication ===== */}
      <Section className="py-16 sm:py-24 bg-muted/30" id="api-docs">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Shield className="mr-1.5 h-3.5 w-3.5" />
              অথেনটিকেশন
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Bearer Token দিয়ে <span className="text-gradient">অথেনটিকেট</span> করুন
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              প্রতিটি API রিকোয়েস্টে আপনার API কী হেডারে Bearer token হিসেবে পাঠান
            </p>
          </FadeUp>

          <FadeUp delay={1} className="max-w-2xl mx-auto">
            <CodeBlock code={authCode} language="bash" label="bash" />
          </FadeUp>

          <FadeUp delay={2}>
            <div className="mt-6 max-w-2xl mx-auto">
              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Shield className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-1">নিরাপত্তা টিপস</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• আপনার API কী কখনো ক্লায়েন্ট-সাইড কোডে ব্যবহার করবেন না</li>
                        <li>• প্রোডাকশনে সবসময় HTTPS ব্যবহার করুন</li>
                        <li>• নিয়মিত আপনার API কী রোটেট করুন</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </FadeUp>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 4: API Endpoints Table ===== */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              API <span className="text-gradient">এন্ডপয়েন্টসমূহ</span>
            </h2>
            <p className="text-muted-foreground">
              আমাদের RESTful API দিয়ে সব ধরনের কুরিয়ার অপারেশন পরিচালনা করুন
            </p>
          </FadeUp>

          <FadeUp delay={1}>
            <Card className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="font-semibold">এন্ডপয়েন্ট</TableHead>
                      <TableHead className="font-semibold">মেথড</TableHead>
                      <TableHead className="font-semibold">বিবরণ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {endpoints.map((ep, i) => (
                      <TableRow key={i}>
                        <TableCell>
                          <code className="text-sm font-mono bg-muted px-2 py-1 rounded">
                            {ep.path}
                          </code>
                        </TableCell>
                        <TableCell>
                          <MethodBadge method={ep.method} />
                        </TableCell>
                        <TableCell className="text-muted-foreground">{ep.desc}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </FadeUp>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 5: Create Parcel API Example ===== */}
      <Section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              পার্সেল তৈরি — <span className="text-gradient">API উদাহরণ</span>
            </h2>
            <p className="text-muted-foreground">
              একটি পার্সেল তৈরির সম্পূর্ণ রিকোয়েস্ট ও রেসপন্স ফরম্যাট
            </p>
          </FadeUp>

          <div className="grid lg:grid-cols-2 gap-6">
            <FadeUp delay={1}>
              <div>
                <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-emerald-500" />
                  রিকোয়েস্ট
                </p>
                <CodeBlock code={parcelRequest} language="json" label="Request" />
              </div>
            </FadeUp>
            <FadeUp delay={2}>
              <div>
                <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                  <ArrowRight className="h-4 w-4 text-primary rotate-180" />
                  রেসপন্স
                </p>
                <CodeBlock code={parcelResponse} language="json" label="Response" />
              </div>
            </FadeUp>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 6: SDK Support ===== */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              অফিসিয়াল <span className="text-gradient">SDK</span> সাপোর্ট
            </h2>
            <p className="text-muted-foreground">
              আপনার পছন্দের ভাষায় সহজে ইন্টিগ্রেট করুন
            </p>
          </FadeUp>

          <FadeUp delay={1}>
            <Card className="glass-card overflow-hidden">
              <Tabs defaultValue="javascript" className="w-full">
                <TabsList className="w-full bg-muted/50 rounded-none border-b border-border h-auto p-0">
                  <TabsTrigger
                    value="javascript"
                    className="flex-1 rounded-none py-3 data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
                  >
                    <Blocks className="mr-2 h-4 w-4 text-amber-500" />
                    JavaScript / Node.js
                  </TabsTrigger>
                  <TabsTrigger
                    value="python"
                    className="flex-1 rounded-none py-3 data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
                  >
                    <Cpu className="mr-2 h-4 w-4 text-blue-500" />
                    Python
                  </TabsTrigger>
                  <TabsTrigger
                    value="php"
                    className="flex-1 rounded-none py-3 data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary"
                  >
                    <Code2 className="mr-2 h-4 w-4 text-indigo-500" />
                    PHP
                  </TabsTrigger>
                </TabsList>
                <CardContent className="p-0">
                  <TabsContent value="javascript" className="mt-0">
                    <CodeBlock code={sdkSnippets.javascript} language="javascript" label="index.js" />
                  </TabsContent>
                  <TabsContent value="python" className="mt-0">
                    <CodeBlock code={sdkSnippets.python} language="python" label="app.py" />
                  </TabsContent>
                  <TabsContent value="php" className="mt-0">
                    <CodeBlock code={sdkSnippets.php} language="php" label="index.php" />
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </FadeUp>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 7: Webhook Events ===== */}
      <Section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <Badge variant="secondary" className="mb-3">
              <Webhook className="mr-1.5 h-3.5 w-3.5" />
              ওয়েবহুক
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              ওয়েবহুক <span className="text-gradient">ইভেন্টসমূহ</span>
            </h2>
            <p className="text-muted-foreground">
              রিয়েল-টাইমে পার্সেল ও পেমেন্ট আপডেট পান
            </p>
          </FadeUp>

          <FadeUp delay={1}>
            <Card className="glass-card">
              <CardContent className="p-4 sm:p-6">
                <div className="grid sm:grid-cols-2 gap-3">
                  {webhookEvents.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors"
                    >
                      <div className={`h-2.5 w-2.5 rounded-full ${item.color} shrink-0`} />
                      <code className="text-sm font-mono font-medium min-w-[160px]">{item.event}</code>
                      <span className="text-sm text-muted-foreground truncate">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </FadeUp>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 8: Rate Limits & Pricing ===== */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              রেট লিমিট ও <span className="text-gradient">প্রাইসিং</span>
            </h2>
            <p className="text-muted-foreground">
              ডেভেলপারদের জন্য ফ্লেক্সিবল ও সাশ্রয়ী প্ল্যান
            </p>
          </FadeUp>

          <div className="grid sm:grid-cols-3 gap-6">
            <FadeUp delay={1}>
              <Card className="glass-card h-full">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Zap className="h-5 w-5 text-amber-500" />
                    ফ্রি প্ল্যান
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold">১,০০০</p>
                    <p className="text-xs text-muted-foreground">request/ঘন্টা</p>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      স্যান্ডবক্স ফ্রি — পরীক্ষার জন্য
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      প্রথম ৫০০ পার্সেল/মাস ফ্রি
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      কমিউনিটি সাপোর্ট
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </FadeUp>

            <FadeUp delay={2}>
              <Card className="glass-card h-full border-primary/30 ring-1 ring-primary/20">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      প্রো প্ল্যান
                    </CardTitle>
                    <Badge className="bg-primary text-primary-foreground text-[10px]">জনপ্রিয়</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold text-gradient">আনলিমিটেড</p>
                    <p className="text-xs text-muted-foreground">request/ঘন্টা</p>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      আনলিমিটেড API রিকোয়েস্ট
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      কাস্টম প্রাইসিং
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      প্রায়োরিটি সাপোর্ট
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </FadeUp>

            <FadeUp delay={3}>
              <Card className="glass-card h-full">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-emerald-500" />
                    এন্টারপ্রাইজ
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold">কাস্টম</p>
                    <p className="text-xs text-muted-foreground">আলোচনা সাপেক্ষে</p>
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      ডেডিকেটেড সার্ভার
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      SLA গ্যারান্টি
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      ২৪/৭ টেকনিক্যাল সাপোর্ট
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </FadeUp>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 9: CTA ===== */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <div className="relative rounded-2xl overflow-hidden p-8 sm:p-12 bg-gradient-to-br from-primary/10 via-secondary to-primary/5 border border-primary/20">
              <div className="absolute inset-0 route-pattern pointer-events-none opacity-50" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Rocket className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                  ডেভেলপার হিসেবে <span className="text-gradient">শুরু করুন</span>
                </h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  আজই রেজিস্ট্রেশন করুন এবং আপনার প্ল্যাটফর্মে নাগাদফাস্ট কুরিয়ার সুবিধা যোগ করুন
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                    onClick={() => navigate('merchant')}
                  >
                    রেজিস্ট্রেশন করুন
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('home')}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    হোমে ফিরে যান
                  </Button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </Section>
    </main>
  );
}