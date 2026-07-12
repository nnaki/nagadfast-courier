'use client';

import { ArrowLeftRight, Search, Download, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট লেনদেন', value: '১২৮', change: 'জীবনব্যাপী', icon: ArrowLeftRight, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'আজকের লেনদেন', value: '৩', change: '৳৩,৭০০', icon: ArrowLeftRight, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'মোট খরচ', value: '৳৪৮,২৫০', change: 'সব পেমেন্ট', icon: ArrowLeftRight, bg: 'from-red-500 to-red-600' },
  { label: 'মোট রিফান্ড', value: '৳৩,৪৫০', change: 'ফেরত পাওনা', icon: ArrowLeftRight, bg: 'from-amber-500 to-amber-600' },
];

const allTransactions = [
  { id: 'TXN-C০১০', type: 'COD পেমেন্ট', amount: '-৳৩,৫০০', method: 'ক্যাশ', order: 'NF-২৪০১১৮', date: '১২ জানু ২০২৫', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'TXN-C০০৯', type: 'COD পেমেন্ট', amount: '-৳২,৪৫০', method: 'ক্যাশ', order: 'NF-২৪০১১৫', date: '১১ জানু ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৮', type: 'রিফান্ড', amount: '৳৮৫০', method: 'ওয়ালেট', order: 'NF-২৪০১০৩', date: '১০ জানু ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৭', type: 'অনলাইন পেমেন্ট', amount: '-৳৪৫০', method: 'বিকাশ', order: 'NF-২৪০১০৮', date: '০৮ জানু ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৬', type: 'ক্যাশব্যাক', amount: '৳১২০', method: 'ওয়ালেট', order: '—', date: '০৮ জানু ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৫', type: 'রিফান্ড', amount: '৳৩৫০', method: 'বিকাশ', order: 'NF-২৪০০৮৫', date: '০৫ জানু ২০২৫', status: 'প্রক্রিয়াধীন', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'TXN-C০০৪', type: 'COD পেমেন্ট', amount: '-৮৫০', method: 'ক্যাশ', order: 'NF-২৪০০৯০', date: '০৩ জানু ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৩', type: 'ক্যাশব্যাক', amount: '৳২২০', method: 'ওয়ালেট', order: '—', date: '০৩ জানু ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function Transactions() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">ট্রানজেকশন</h1>
          <p className="text-sm text-muted-foreground mt-1">আপনার সকল আর্থিক লেনদেনের ইতিহাস</p>
        </div>
        <Button variant="outline" size="sm"><Download size={16} className="mr-1.5" />স্টেটমেন্ট</Button>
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">সব ট্রানজেকশন</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input placeholder="ট্রানজেকশন খুঁজুন..." className="pl-9 h-9" />
              </div>
              <Button variant="outline" size="icon" className="h-9 w-9 shrink-0"><Filter size={16} /></Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="payment" className="text-xs">পেমেন্ট</TabsTrigger>
                <TabsTrigger value="refund" className="text-xs">রিফান্ড</TabsTrigger>
                <TabsTrigger value="cashback" className="text-xs">ক্যাশব্যাক</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">TXN আইডি</TableHead>
                    <TableHead>ধরন</TableHead>
                    <TableHead>পরিমাণ</TableHead>
                    <TableHead className="hidden sm:table-cell">পদ্ধতি</TableHead>
                    <TableHead className="hidden md:table-cell">অর্ডার</TableHead>
                    <TableHead>তারিখ</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allTransactions.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="pl-6 font-mono text-sm">{t.id}</TableCell>
                      <TableCell className="text-sm">{t.type}</TableCell>
                      <TableCell className={`font-medium ${t.amount.startsWith('-') ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{t.amount}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{t.method}</TableCell>
                      <TableCell className="hidden md:table-cell font-mono text-xs">{t.order}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{t.date}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={t.statusColor}>{t.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}