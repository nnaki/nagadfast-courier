'use client';

import { ShieldCheck, Clock, CheckCircle2, AlertCircle, Upload, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'KYC স্ট্যাটাস', value: 'সম্পন্ন', change: 'যাচাই হয়েছে', icon: ShieldCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ভেরিফিকেশন স্কোর', value: '৯৫/১০০', change: 'উচ্চ বিশ্বাস', icon: CheckCircle2, bg: 'from-orange-500 to-orange-600' },
  { label: 'পেন্ডিং ডকুমেন্ট', value: '০', change: 'সব আপলোড', icon: FileText, bg: 'from-amber-500 to-amber-600' },
  { label: 'শেষ যাচাই', value: '১৫ দিন আগে', change: '২৭ ডিসেম্বর', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const documents = [
  { name: 'ট্রেড লাইসেন্স', status: 'যাচাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ ডিসেম্বর ২০২৪' },
  { name: 'NID (জাতীয় পরিচয়পত্র)', status: 'যাচাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ ডিসেম্বর ২০২৪' },
  { name: 'ব্যাংক স্টেটমেন্ট', status: 'যাচাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ ডিসেম্বর ২০২৪' },
  { name: 'ব্যবসার ঠিকানা প্রমাণ', status: 'যাচাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ ডিসেম্বর ২০২৪' },
  { name: 'মালিকের ছবি', status: 'যাচাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ ডিসেম্বর ২০২৪' },
];

export default function KYC() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">KYC ভেরিফিকেশন</h1>
          <p className="text-sm text-muted-foreground mt-1">আপনার পরিচয় যাচাই ও ডকুমেন্ট আপলোড</p>
        </div>
        <Button variant="outline" size="sm"><FileText size={16} className="mr-1.5" />KYC রিপোর্ট ডাউনলোড</Button>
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

      <Card className="border-green-200 dark:border-green-900/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <ShieldCheck className="text-green-600 dark:text-green-400 size-7" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-green-700 dark:text-green-400">KYC সম্পন্ন</h2>
              <p className="text-sm text-muted-foreground">আপনার অ্যাকাউন্ট সম্পূর্ণভাবে যাচাই হয়েছে</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">ভেরিফিকেশন প্রগ্রেস</span>
              <span className="font-medium">৯৫%</span>
            </div>
            <Progress value={95} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">ডকুমেন্ট তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {documents.map((d) => (
            <div key={d.name} className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                  <FileText size={18} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-sm">{d.name}</p>
                  <p className="text-xs text-muted-foreground">আপলোড: {d.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className={d.statusColor}>{d.status}</Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Upload size={14} /></Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}