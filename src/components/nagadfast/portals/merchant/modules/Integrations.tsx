'use client';

import { Puzzle, Link2, Key, Globe, Zap, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const kpis = [
  { label: 'সক্রিয় ইন্টিগ্রেশন', value: '৫', change: 'চালু আছে', icon: Link2, bg: 'from-orange-500 to-orange-600' },
  { label: 'API কল (আজ)', value: '৩,৪৫৬', change: '+১২%', icon: Zap, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সফল রেট', value: '৯৯.২%', change: '+০.৩%', icon: CheckCircle2, bg: 'from-amber-500 to-amber-600' },
  { label: 'ত্রুটি', value: '২৮', change: '-৪.৫%', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
];

const integrations = [
  { name: 'ওয়ার্ডপ্রেস / উকমার্স', desc: 'আপনার ওয়ার্ডপ্রেস স্টোর সরাসরি কানেক্ট', icon: Globe, connected: true, color: 'from-blue-500 to-blue-600', calls: '১,২৪৫' },
  { name: 'Shopify', desc: 'Shopify স্টোর অটো সিঙ্ক', icon: Zap, connected: true, color: 'from-green-500 to-green-600', calls: '৮৯০' },
  { name: 'Facebook Pixel', desc: 'ইভেন্ট ট্র্যাকিং ও কনভারশন API', icon: Puzzle, connected: true, color: 'from-indigo-500 to-indigo-600', calls: '৫৬৭' },
  { name: 'Google Analytics', desc: 'ই-কমার্স ট্র্যাকিং ও রিপোর্টিং', icon: Link2, connected: false, color: 'from-amber-500 to-orange-600', calls: '—' },
  { name: 'বিকাশ পেমেন্ট', desc: 'বিকাশ মার্চেন্ট পেমেন্ট গেটওয়ে', icon: Key, connected: true, color: 'from-pink-500 to-rose-600', calls: '৪৫৬' },
  { name: 'Nagad Pay', desc: 'নগদ মার্চেন্ট পেমেন্ট', icon: Key, connected: false, color: 'from-orange-500 to-red-600', calls: '—' },
  { name: 'WhatsApp Business API', desc: 'কাস্টমার নোটিফিকেশন ও চ্যাটবট', icon: Puzzle, connected: false, color: 'from-green-500 to-emerald-600', calls: '—' },
  { name: 'Slack নোটিফিকেশন', desc: 'টিম অ্যালার্ট ও রিপোর্ট', icon: Link2, connected: true, color: 'from-purple-500 to-violet-600', calls: '২৯৮' },
];

export default function Integrations() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">ইন্টিগ্রেশন্স</h1>
        <p className="text-sm text-muted-foreground mt-1">তৃতীয় পক্ষের সেবা ও API কানেক্ট করুন</p>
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
        <CardHeader className="pb-3">
          <CardTitle className="text-base">উপলব্ধ ইন্টিগ্রেশন</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {integrations.map((i) => (
              <Card key={i.name} className="overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${i.color}`} />
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`flex size-10 items-center justify-center rounded-lg bg-gradient-to-br ${i.color} text-white`}>
                      <i.icon size={20} />
                    </div>
                    {i.connected ? (
                      <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px]">সংযুক্ত</Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px]">সংযোগ করুন</Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm">{i.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{i.desc}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t">
                    <span className="text-[10px] text-muted-foreground">API কল: {i.calls}/দিন</span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      {i.connected ? 'সেটিংস' : 'কানেক্ট'} <ExternalLink size={12} className="ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}