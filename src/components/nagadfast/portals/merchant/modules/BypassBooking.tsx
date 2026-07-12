'use client';

import { Zap, Clock, Truck, CheckCircle2, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const kpis = [
  { label: 'আজ বাইপাস', value: '২৩', change: '+৫', icon: Zap, bg: 'from-orange-500 to-orange-600' },
  { label: 'পেন্ডিং', value: '৭', change: '-২', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সম্পন্ন', value: '১৬', change: '+৮', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় সময়', value: '৪.২ মি.', icon: Truck, bg: 'from-sky-500 to-sky-600' },
];

const recentBookings = [
  { id: 'BP-২৪০১১৫', name: 'রহিম শপ', area: 'মিরপুর', parcels: 5, amount: '৳৬,২০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'BP-২৪০১১৪', name: 'ফাতেমা স্টোর', area: 'ধানমন্ডি', parcels: 3, amount: '৳৩,৪৫০', status: 'প্রসেসিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { id: 'BP-২৪০১১৩', name: 'টেক জোন', area: 'উত্তরা', parcels: 8, amount: '৳১৫,৮০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'BP-২৪০১১২', name: 'গ্রিন শপ', area: 'গুলশান', parcels: 2, amount: '৳১,৯০০', status: 'পেন্ডিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
];

export default function BypassBooking() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">বাইপাস বুকিং</h1>
        <p className="text-sm text-muted-foreground mt-1">দ্রুত বুকিং — সরাসরি রাইডার অ্যাসাইনমেন্ট</p>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} আজকের হিসাব</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">নতুন বাইপাস বুকিং</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">প্রেরকের নাম</Label>
                <Input placeholder="প্রেরকের নাম লিখুন" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">ফোন নম্বর</Label>
                <Input placeholder="০১XXX-XXXXXX" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">পিকআপ এরিয়া</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="এরিয়া নির্বাচন" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mirpur">মিরপুর</SelectItem>
                    <SelectItem value="dhanmondi">ধানমন্ডি</SelectItem>
                    <SelectItem value="uttara">উত্তরা</SelectItem>
                    <SelectItem value="gulshan">গুলশান</SelectItem>
                    <SelectItem value="banani">বনানী</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">পার্সেল সংখ্যা</Label>
                <Input type="number" placeholder="১" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">পিকআপ ঠিকানা</Label>
              <Textarea placeholder="বিস্তারিত পিকআপ ঠিকানা লিখুন" rows={2} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">বিশেষ নির্দেশনা</Label>
              <Textarea placeholder="যদি কোনো বিশেষ নির্দেশনা থাকে..." rows={2} />
            </div>
            <Button className="w-full sm:w-auto">
              <Send size={16} className="mr-1.5" />বুকিং কনফার্ম
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">সাম্প্রতিক বুকিং</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{b.id}</p>
                  <p className="font-medium text-sm mt-0.5">{b.name}</p>
                  <p className="text-xs text-muted-foreground">{b.area} • {b.parcels} পিস • {b.amount}</p>
                </div>
                <Badge variant="secondary" className={b.statusColor}>{b.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}