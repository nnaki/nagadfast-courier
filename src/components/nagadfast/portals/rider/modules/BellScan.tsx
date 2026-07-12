'use client';

import { ScanLine, CheckCircle2, AlertCircle, Package, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'আজ স্ক্যান', value: '৪২', change: '+৮ গতকালের চেয়ে', icon: ScanLine, bg: 'from-green-500 to-green-600' },
  { label: 'সফল', value: '৪০', change: '৯৫.২%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ব্যর্থ', value: '২', change: 'ডুপ্লিকেট', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
  { label: 'পেন্ডিং', value: '৬', change: 'স্ক্যান বাকি', icon: Package, bg: 'from-amber-500 to-amber-600' },
];

const recentScans = [
  { id: 'NF-২৪০১১৫', action: 'ডেলিভারি স্ক্যান', time: '২ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৪', action: 'পিকআপ স্ক্যান', time: '৫ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৩', action: 'হাব ইন স্ক্যান', time: '১২ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১২', action: 'ডেলিভারি স্ক্যান', time: '১৮ মিনিট আগে', status: 'ডুপ্লিকেট', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { id: 'NF-২৪০১১১', action: 'রিটার্ন স্ক্যান', time: '২৫ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function BellScan() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">বেল স্ক্যান</h1>
        <p className="text-sm text-muted-foreground mt-1">বারকোড/QR স্ক্যান করে পার্সেল আপডেট করুন</p>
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
        <CardContent className="p-8 flex flex-col items-center text-center">
          <div className="size-20 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
            <ScanLine className="text-green-600 dark:text-green-400 size-10" />
          </div>
          <h2 className="text-lg font-semibold mb-2">বারকোড স্ক্যান করুন</h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">পার্সেলের বারকোড বা QR কোড স্ক্যান করুন অথবা ম্যানুয়ালি আইডি লিখুন</p>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
            <Input placeholder="পার্সেল আইডি লিখুন (NF-XXXXXX)" className="h-11" />
            <Button className="w-full sm:w-auto h-11 bg-green-600 hover:bg-green-700">
              <Camera size={16} className="mr-1.5" />স্ক্যান
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সাম্প্রতিক স্ক্যান</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentScans.map((s) => (
            <div key={s.id + s.time} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-medium">{s.id}</span>
                  <Badge variant="outline" className="text-[10px]">{s.action}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{s.time}</p>
              </div>
              <Badge variant="secondary" className={s.statusColor}>{s.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}