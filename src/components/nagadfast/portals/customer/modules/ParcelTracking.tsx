'use client';

import { MapPin, Package, Truck, CheckCircle2, Clock, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'সক্রিয় পার্সেল', value: '৩', change: 'ট্র্যাকিং চলছে', icon: Package, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'মোট ট্র্যাক', value: '৪৫', change: 'জীবনব্যাপী', icon: MapPin, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ডেলিভার্ড', value: '৩৮', change: '৮৪.৪%', icon: CheckCircle2, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় ডেলিভারি', value: '১.৫ দিন', change: 'গড় সময়', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const trackingSteps = [
  { time: '১০:৩৫ AM', date: '১২ জানুয়ারি ২০২৫', event: 'ডেলিভারি সম্পন্ন', location: 'মিরপুর ১০, ঢাকা', status: 'completed', icon: CheckCircle2 },
  { time: '০৯:৪৫ AM', date: '১২ জানুয়ারি ২০২৫', event: 'ডেলিভারি চেষ্টা', location: 'মিরপুর ১০, ঢাকা', status: 'completed', icon: Truck },
  { time: '০৭:০০ AM', date: '১২ জানুয়ারি ২০২৫', event: 'রাইডার অ্যাসাইন', location: 'মিরপুর হাব', status: 'completed', icon: Truck },
  { time: '৬:০০ AM', date: '১২ জানুয়ারি ২০২৫', event: 'হাব আউট', location: 'মিরপুর হাব', status: 'completed', icon: Package },
  { time: '৮:০০ PM', date: '১১ জানুয়ারি ২০২৫', event: 'হাব ইন', location: 'সেন্ট্রাল হাব', status: 'completed', icon: Package },
  { time: '৩:০০ PM', date: '১১ জানুয়ারি ২০২৫', event: 'পিকআপ সম্পন্ন', location: 'ধানমন্ডি, ঢাকা', status: 'completed', icon: CheckCircle2 },
  { time: '২:৩০ PM', date: '১১ জানুয়ারি ২০২৫', event: 'অর্ডার তৈরি', location: 'রহিম ইলেকট্রনিক্স', status: 'completed', icon: Clock },
];

export default function ParcelTracking() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">পার্সেল ট্র্যাকিং</h1>
        <p className="text-sm text-muted-foreground mt-1">আপনার পার্সেলের বর্তমান অবস্থান ও স্ট্যাটাস দেখুন</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="overflow-hidden py-0 gap-0">
            <div className={`bg-gradient-to-br ${kpi.bg} px-5 py-4 flex items-center justify-between`}>
              <div>
                <p className="text-white/80 text-xs font-medium">{kpi.label}</p>
                <p className="text-white text-2xl font-bold mt-1">{kpi.value}</p>
              </div>
              <kpi.icon className="text-white/30 size-10" />
            </div>
            <CardContent className="px-5 py-2.5">
              <span className="text-xs text-muted-foreground">{kpi.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
            <div className="relative flex-1 w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="পার্সেল আইডি লিখুন (NF-XXXXXX)" className="pl-9 h-11" defaultValue="NF-২৪০১১৫" />
            </div>
            <Button>ট্র্যাক করুন</Button>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 border mb-6">
            <div className="flex size-12 items-center justify-center rounded-xl bg-cyan-100 dark:bg-cyan-900/30">
              <Package className="text-cyan-600 dark:text-cyan-400 size-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold">NF-২৪০১১৫</span>
                <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">ডেলিভার্ড</Badge>
              </div>
              <p className="text-sm text-muted-foreground">ওয়্যারলেস ইয়ারবাড • COD: ৳২,৪৫০</p>
            </div>
          </div>

          <h3 className="font-semibold text-sm mb-4">ট্র্যাকিং বিবরণ</h3>
          <div className="space-y-0">
            {trackingSteps.map((step, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`flex size-8 items-center justify-center rounded-full ${step.status === 'completed' ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400' : 'bg-muted text-muted-foreground'}`}>
                    <step.icon size={16} />
                  </div>
                  {idx < trackingSteps.length - 1 && <div className="w-0.5 h-8 bg-border" />}
                </div>
                <div className="pb-6">
                  <p className="font-medium text-sm">{step.event}</p>
                  <p className="text-xs text-muted-foreground">{step.location}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{step.date} • {step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}