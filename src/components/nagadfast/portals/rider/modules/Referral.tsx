'use client';

import { UserPlus, Gift, Users, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট রেফারেল', value: '৮', change: 'আপনার কোড থেকে', icon: UserPlus, bg: 'from-green-500 to-green-600' },
  { label: 'সক্রিয় মার্চেন্ট', value: '৫', change: 'রেফার করা', icon: Users, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'মোট বোনাস', value: '৳৪,০০০', change: '৳৫০০/মার্চেন্ট', icon: Gift, bg: 'from-amber-500 to-amber-600' },
  { label: 'পেন্ডিং বোনাস', value: '৳১,৫০০', change: '৩টি অপেক্ষমান', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const referrals = [
  { name: 'ফাতেমা ফ্যাশন', phone: '০১৮১১-২২৩৩৪৪', joinDate: '১ ডিসেম্বর ২০২৪', orders: 45, bonus: '৳৫০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'টেক শপ বিডি', phone: '০১৯১৫-৬৭৮৯০১', joinDate: '১৫ ডিসেম্বর ২০২৪', orders: 32, bonus: '৳৫০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'হোম ডেকোর', phone: '০১৬১৩-৪৫৬৭৮৯', joinDate: '২০ ডিসেম্বর ২০২৪', orders: 18, bonus: '৳৫০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'বুক পয়েন্ট', phone: '০১৫১৪-৫৬৭৮৯০', joinDate: '২৫ ডিসেম্বর ২০২৪', orders: 12, bonus: '৳৫০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'গ্রিন মার্ট', phone: '০১৭১৬-৭৮৯০১২', joinDate: '৫ জানুয়ারি ২০২৫', orders: 5, bonus: '৳৫০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'স্টাইল হাউজ', phone: '০১৮১৭-৮৯০১২৩', joinDate: '৮ জানুয়ারি ২০২৫', orders: 2, bonus: '—', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'খাদ্য মহাল', phone: '০১৯১৮-৯০১২৩৪', joinDate: '১০ জানুয়ারি ২০২৫', orders: 0, bonus: '—', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'প্রিমিয়ার শপ', phone: '০১৭১৯-০১২৩৪৫', joinDate: '১১ জানুয়ারি ২০২৫', orders: 0, bonus: '—', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
];

export default function Referral() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">মার্চেন্ট রেফারেল</h1>
          <p className="text-sm text-muted-foreground mt-1">মার্চেন্ট রেফার করুন ও বোনাস অর্জন করুন</p>
        </div>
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
          <h2 className="font-semibold mb-2">আপনার রেফারেল কোড</h2>
          <div className="flex items-center gap-3">
            <Input readOnly value="RIDER-KARIM-২০২৫" className="font-mono text-lg max-w-xs" />
            <Button variant="outline">কপি</Button>
            <Button variant="outline">শেয়ার</Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">প্রতিটি সফল রেফারেলে ৳500 বোনাস! মার্চেন্টকে কমপক্ষে 10টি অর্ডার করতে হবে।</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">রেফারেল তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <div className="px-6 space-y-3">
              {referrals.map((r) => (
                <div key={r.phone} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">{r.name}</p>
                      <Badge variant="secondary" className={r.statusColor}>{r.status}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{r.joinDate} • {r.orders} অর্ডার</p>
                  </div>
                  <span className="font-medium text-sm text-green-600 dark:text-green-400">{r.bonus}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}