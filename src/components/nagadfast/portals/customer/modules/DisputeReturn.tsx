'use client';

import { AlertTriangle, Clock, CheckCircle2, MessageSquare, Plus, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const kpis = [
  { label: 'মোট ডিসপিউট', value: '৪', change: 'জীবনব্যাপী', icon: AlertTriangle, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'চলমান', value: '১', change: 'প্রক্রিয়াধীন', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সমাধান হয়েছে', value: '২', change: 'রিফান্ড প্রাপ্ত', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'প্রত্যাখ্যাত', value: '১', change: 'প্রমাণ অপর্যাপ্ত', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
];

const disputes = [
  { id: 'DSP-০০৪', order: 'NF-২৪০১১৮', item: 'স্মার্টওয়াচ প্রো', reason: 'ত্রুটিপূর্ণ পণ্য', amount: '৳৩,৫০০', status: 'চলমান', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', date: '১২ জানুয়ারি ২০২৫' },
  { id: 'DSP-০০৩', order: 'NF-২৪০১০৩', item: 'কটন শার্ট', reason: 'সাইজ মেলেনি', amount: '৳৮৫০', status: 'সমাধান হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '০৮ জানুয়ারি ২০২৫' },
  { id: 'DSP-০০২', order: 'NF-২৪০০৮৫', item: 'ব্লুটুথ স্পিকার', reason: 'কাজ করছে না', amount: '৳১,৫০০', status: 'সমাধান হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '২৫ ডিসেম্বর ২০২৪' },
  { id: 'DSP-০০১', order: 'NF-২৪০০৫০', item: 'ফিটনেস ব্যান্ড', reason: 'রঙ ভিন্ন', amount: '৳৬৫০', status: 'প্রত্যাখ্যাত', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: '১০ ডিসেম্বর ২০২৪' },
];

export default function DisputeReturn() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">ডিসপিউট / রিটার্ন</h1>
          <p className="text-sm text-muted-foreground mt-1">পার্সেল ফেরত বা অভিযোগ জানান</p>
        </div>
        <Button size="sm"><Plus size={16} className="mr-1.5" />নতুন ডিসপিউট</Button>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">ডিসপিউট তালিকা</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {disputes.map((d) => (
              <div key={d.id} className="p-4 rounded-lg border bg-muted/30">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium">{d.id}</span>
                      <Badge variant="secondary" className={d.statusColor}>{d.status}</Badge>
                    </div>
                    <p className="text-sm font-medium mt-1">{d.item} — {d.reason}</p>
                    <p className="text-xs text-muted-foreground">অর্ডার: {d.order} • {d.amount} • {d.date}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><MessageSquare size={14} /></Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">নতুন ডিসপিউট</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm">অর্ডার আইডি</Label>
              <Input placeholder="NF-XXXXXX" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">সমস্যার ধরন</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="নির্বাচন করুন" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="defective">ত্রুটিপূর্ণ পণ্য</SelectItem>
                  <SelectItem value="wrong">ভুল পণ্য</SelectItem>
                  <SelectItem value="size">সাইজ সমস্যা</SelectItem>
                  <SelectItem value="damaged">ক্ষতিগ্রস্ত</SelectItem>
                  <SelectItem value="other">অন্যান্য</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">বিস্তারিত বর্ণনা</Label>
              <Textarea placeholder="সমস্যাটি বিস্তারিত লিখুন..." rows={3} />
            </div>
            <Button className="w-full">জমা দিন</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}