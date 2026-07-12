'use client';

import { Bot, Zap, Clock, CheckCircle2, Brain, Plus, ToggleLeft, ToggleRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

const kpis = [
  { label: 'সক্রিয় রুল', value: '৮', change: 'চালু আছে', icon: Bot, bg: 'from-purple-500 to-purple-600' },
  { label: 'স্বয়ংক্রিয় কাজ', value: '২,৩৪৫', change: 'এই মাসে', icon: Zap, bg: 'from-orange-500 to-orange-600' },
  { label: 'সময় সাশ্রয়', value: '৪২ ঘণ্টা', change: '~৭০% কম', icon: Clock, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সফলতা হার', value: '৯৬.৫%', change: '+১.২%', icon: CheckCircle2, bg: 'from-sky-500 to-sky-600' },
];

const rules = [
  { name: 'স্বয়ংক্রিয় রিটার্ন অনুমোদন', desc: 'রিটার্ন রিকোয়েস্ট যাচাই হলে স্বয়ংক্রিয় অনুমোদন', trigger: 'রিটার্ন রিকোয়েস্ট', action: 'স্বয়ংক্রিয় অনুমোদন', active: true, tag: 'ফুলফিলমেন্ট' },
  { name: 'SMS নোটিফিকেশন', desc: 'ডেলিভারি সম্পন্ন হলে কাস্টমারকে SMS', trigger: 'ডেলিভারি সম্পন্ন', action: 'SMS পাঠান', active: true, tag: 'নোটিফিকেশন' },
  { name: 'লো-স্টক সতর্কতা', desc: 'স্টক ৫ এর নিচে নামলে নোটিফিকেশন', trigger: 'স্টক < ৫', action: 'ইমেইল + পুশ', active: true, tag: 'ইনভেন্টরি' },
  { name: 'AI ফ্রড ডিটেকশন', desc: 'সন্দেহজনক অর্ডার স্বয়ংক্রিয় ব্লক', trigger: 'ফ্রড স্কোর > ৮০%', action: 'অর্ডার হোল্ড', active: true, tag: 'নিরাপত্তা' },
  { name: 'অটো রেটিং রিকোয়েস্ট', desc: 'ডেলিভারির ২৪ ঘণ্টা পর রেটিং রিকোয়েস্ট', trigger: 'ডেলিভারি + ২৪hr', action: 'পুশ নোটিফিকেশন', active: false, tag: 'মার্কেটিং' },
  { name: 'হাব রুটিং অপ্টিমাইজ', desc: 'AI দিয়ে সেরা হাব ও রুট নির্বাচন', trigger: 'নতুন অর্ডার', action: 'অটো হাব অ্যাসাইন', active: true, tag: 'লজিস্টিক্স' },
];

export default function Automation() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">AI অটোমেশন</h1>
          <p className="text-sm text-muted-foreground mt-1">স্মার্ট অটোমেশন রুল তৈরি ও পরিচালনা</p>
        </div>
        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
          <Plus size={16} className="mr-1.5" />নতুন রুল তৈরি
        </Button>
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

      <Card className="bg-gradient-to-r from-purple-600 to-purple-700 border-0 text-white">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
            <Brain size={24} />
          </div>
          <div>
            <p className="font-semibold text-sm">AI অটোমেশন ইঞ্জিন সক্রিয়</p>
            <p className="text-purple-100 text-sm mt-0.5">আপনার ব্যবসার প্যাটার্ন শিখে স্বয়ংক্রিয়ভাবে সেরা অটোমেশন রুল সুপারিশ করা হচ্ছে।</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">অটোমেশন রুল</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {rules.map((r) => (
            <div key={r.name} className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border bg-muted/30">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">{r.name}</p>
                  <Badge variant="secondary" className="text-[10px] bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">{r.tag}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] bg-muted px-2 py-0.5 rounded">ট্রিগার: {r.trigger}</span>
                  <span className="text-[10px] bg-muted px-2 py-0.5 rounded">অ্যাকশন: {r.action}</span>
                </div>
              </div>
              <Switch defaultChecked={r.active} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}