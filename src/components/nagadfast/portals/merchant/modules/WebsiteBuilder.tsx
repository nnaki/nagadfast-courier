'use client';

import { Globe, Eye, MousePointerClick, ShoppingCart, Brain, Sparkles, Palette, Layout } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const kpis = [
  { label: 'সক্রিয় সাইট', value: '২', change: '+১', icon: Globe, bg: 'from-orange-500 to-orange-600' },
  { label: 'মোট ভিজিট', value: '৮,৪৫০', change: '+৩২%', icon: Eye, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ক্লিক থ্রু', value: '২.৪K', change: '+১৮%', icon: MousePointerClick, bg: 'from-amber-500 to-amber-600' },
  { label: 'কনভারশন', value: '১২৫', change: '+৪৫%', icon: ShoppingCart, bg: 'from-sky-500 to-sky-600' },
];

const templates = [
  { name: 'ফ্যাশন স্টোর', desc: 'পোশাক ও ফ্যাশন পণ্যের জন্য', color: 'from-pink-500 to-rose-600', badge: 'জনপ্রিয়' },
  { name: 'ইলেকট্রনিক্স শপ', desc: 'গ্যাজেট ও ইলেকট্রনিক্স', color: 'from-sky-500 to-blue-600', badge: 'নতুন' },
  { name: 'ফুড ডেলিভারি', desc: 'খাদ্য ও রেস্তোরাঁ', color: 'from-orange-500 to-red-600', badge: '' },
  { name: 'জেনারেল স্টোর', desc: 'যেকোনো ধরনের পণ্য', color: 'from-emerald-500 to-teal-600', badge: 'জনপ্রিয়' },
  { name: 'হোম ও লিভিং', desc: 'হোম ডেকোর ও আসবাবপত্র', color: 'from-amber-500 to-yellow-600', badge: '' },
  { name: 'হেলথ ও বিউটি', desc: 'স্বাস্থ্য ও সৌন্দর্য পণ্য', color: 'from-violet-500 to-purple-600', badge: 'নতুন' },
];

export default function WebsiteBuilder() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">AI ওয়েবসাইট বিল্ডার</h1>
          <p className="text-sm text-muted-foreground mt-1">AI দিয়ে মিনিটেই আপনার ই-কমার্স ওয়েবসাইট তৈরি করুন</p>
        </div>
        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
          <Sparkles size={16} className="mr-1.5" />AI দিয়ে তৈরি করুন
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত মাসের তুলনায়</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-purple-600 to-purple-700 border-0 text-white">
        <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
            <Brain size={24} />
          </div>
          <div className="flex-1">
            <p className="font-semibold">AI প্রম্পট দিন, ওয়েবসাইট রেডি!</p>
            <p className="text-purple-100 text-sm mt-0.5">আপনার ব্যবসার ধরন, পণ্যের বিবরণ লিখুন — AI স্বয়ংক্রিয়ভাবে সম্পূর্ণ ওয়েবসাইট তৈরি করবে।</p>
          </div>
          <Button variant="secondary" size="sm" className="shrink-0">
            <Sparkles size={14} className="mr-1.5" />চেষ্টা করুন
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">টেমপ্লেট থেকে শুরু করুন</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((t) => (
              <Card key={t.name} className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
                <div className={`h-28 bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                  <Layout className="text-white/40 size-16" />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm">{t.name}</h3>
                    {t.badge && (
                      <Badge variant="secondary" className="text-[10px] bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                        {t.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
                  <Button variant="outline" size="sm" className="w-full mt-3">নির্বাচন করুন</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}