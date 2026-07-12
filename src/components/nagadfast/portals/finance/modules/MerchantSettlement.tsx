'use client';

import { Store, Clock, CheckCircle2, Banknote, ArrowRightLeft, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট সেটেলমেন্ট (এমটিডি)', value: '৳৩.১ কোটি', change: '২৪০টি মার্চেন্ট', icon: Store, bg: 'from-sky-500 to-sky-600' },
  { label: 'পেন্ডিং সেটেলমেন্ট', value: '৳৪৫ লক্ষ', change: '১২০টি পেন্ডিং', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'আজকের সেটেলমেন্ট', value: '৳১৮.৫ লক্ষ', change: '২৮টি প্রক্রিয়া', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সেটেলমেন্ট সাইকেল', value: 'T+২', change: 'গড় সময়', icon: Banknote, bg: 'from-violet-500 to-violet-600' },
];

const settlements = [
  { merchant: 'রহিম ইলেকট্রনিক্স', merchantId: 'MER-1042', totalCOD: '৳২,৪৫,০০০', charges: '৳৪,৯০০', netAmount: '৳২,৪০,১০০', method: 'বিকাশ', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ জুলাই ২০২৫' },
  { merchant: 'ফাতেমা ফ্যাশন', merchantId: 'MER-0876', totalCOD: '৳১,২৮,৫০০', charges: '৳২,৫৭০', netAmount: '৳১,২৫,৯৩০', method: 'ব্যাংক ট্রান্সফার', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', date: '১৫ জুলাই ২০২৫' },
  { merchant: 'টেক শপ বিডি', merchantId: 'MER-2103', totalCOD: '৳৪,৮৫,০০০', charges: '৳৯,৭০০', netAmount: '৳৪,৭৫,৩০০', method: 'নগদ', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', date: '১৪ জুলাই ২০২৫' },
  { merchant: 'আমিন ট্রেডার্স', merchantId: 'MER-0534', totalCOD: '৳৮৭,২০০', charges: '৳১,৭৪৪', netAmount: '৳৮৫,৪৫৬', method: 'বিকাশ', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৪ জুলাই ২০২৫' },
  { merchant: 'গ্রিন মার্ট', merchantId: 'MER-1876', totalCOD: '৳৩,২০,০০০', charges: '৳৬,৪০০', netAmount: '৳৩,১৩,৬০০', method: 'ব্যাংক ট্রান্সফার', status: 'ব্যর্থ', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: '১৩ জুলাই ২০২৫' },
  { merchant: 'দারুচিনি কিচেন', merchantId: 'MER-0912', totalCOD: '৳১,৬৫,০০০', charges: '৳৩,৩০০', netAmount: '৳১,৬১,৭০০', method: 'নগদ', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৩ জুলাই ২০২৫' },
  { merchant: 'বুক হাউজ ২৪', merchantId: 'MER-3201', totalCOD: '৳৫,২২,০০০', charges: '৳১০,৪৪০', netAmount: '৳৫,১১,৫৬০', method: 'বিকাশ', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', date: '১২ জুলাই ২০২৫' },
  { merchant: 'স্মার্ট গ্যাজেট', merchantId: 'MER-2450', totalCOD: '৳৬,৮০,০০০', charges: '৳১৩,৬০০', netAmount: '৳৬,৬৬,৪০০', method: 'ব্যাংক ট্রান্সফার', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', date: '১২ জুলাই ২০২৫' },
];

export default function MerchantSettlement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">মার্চেন্ট সেটেলমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">মার্চেন্টদের COD পেমেন্ট সেটেলমেন্ট ম্যানেজমেন্ট</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="মার্চেন্ট খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button size="sm" className="gap-1.5">
            <ArrowRightLeft size={14} />
            ব্যাচ সেটেলমেন্ট
          </Button>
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

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সেটেলমেন্ট তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">মার্চেন্ট</TableHead>
                  <TableHead className="hidden md:table-cell">ID</TableHead>
                  <TableHead>মোট COD</TableHead>
                  <TableHead className="hidden lg:table-cell">চার্জ</TableHead>
                  <TableHead>প্রদেয়</TableHead>
                  <TableHead className="hidden md:table-cell">পদ্ধতি</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="hidden lg:table-cell">তারিখ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {settlements.map((s) => (
                  <TableRow key={s.merchantId}>
                    <TableCell className="pl-6 font-medium">{s.merchant}</TableCell>
                    <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{s.merchantId}</TableCell>
                    <TableCell className="font-mono text-sm">{s.totalCOD}</TableCell>
                    <TableCell className="hidden lg:table-cell font-mono text-sm text-red-500">{s.charges}</TableCell>
                    <TableCell className="font-mono text-sm font-medium">{s.netAmount}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{s.method}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={s.statusColor}>{s.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground text-xs">{s.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}