'use client';

import { Wallet, ArrowDownCircle, ArrowUpCircle, Clock, CheckCircle2, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'ওয়ালেট ব্যালেন্স', value: '৳৫২,৩০০', change: 'সক্রিয়', icon: Wallet, bg: 'from-orange-500 to-orange-600' },
  { label: 'পেন্ডিং সেটেলমেন্ট', value: '৳১৮,৪৫০', change: '৩টি অর্ডার', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'মোট আয় (মাসিক)', value: '৳২,৮৫,০০০', change: '+২১.৩%', icon: ArrowDownCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'মোট খরচ', value: '৳৪২,৭০০', change: 'ডেলিভারি চার্জ', icon: ArrowUpCircle, bg: 'from-red-500 to-red-600' },
];

const transactions = [
  { id: 'TXN-২৪০১১৫', type: 'COD সংগ্রহ', amount: '৳২,৪৫০', method: 'ক্যাশ', date: '১২ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-২৪০১১৪', type: 'ডেলিভারি চার্জ', amount: '-৳১২০', method: 'ওয়ালেট', date: '১২ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-২৪০১১৩', type: 'COD সংগ্রহ', amount: '৳৩,২০০', method: 'ক্যাশ', date: '১১ জানুয়ারি ২০২৫', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'TXN-২৪০১১২', type: 'রিটার্ন চার্জ', amount: '-৳৮০', method: 'ওয়ালেট', date: '১১ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-২৪০১১১', type: 'ওয়ালেট উত্তোলন', amount: '-৳২০,০০০', method: 'বিকাশ', date: '১০ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-২৪০১১০', type: 'COD সংগ্রহ', amount: '৳১,৮০০', method: 'ক্যাশ', date: '১০ জানুয়ারি ২০২৫', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { id: 'TXN-২৪০১০৯', type: 'COD সংগ্রহ', amount: '৳৪,১০০', method: 'ক্যাশ', date: '০৯ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-২৪০১০৮', type: 'ডেলিভারি চার্জ', amount: '-৯৫', method: 'ওয়ালেট', date: '০৯ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function CODWallet() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">COD ওয়ালেট</h1>
          <p className="text-sm text-muted-foreground mt-1">আপনার COD ব্যালেন্স ও ট্রানজেকশন পরিচালনা</p>
        </div>
        <Button size="sm"><ArrowUpCircle size={16} className="mr-1.5" />টাকা উত্তোলন</Button>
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
            <CardTitle className="text-base">ট্রানজেকশন ইতিহাস</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="TXN আইডি খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="income" className="text-xs">আয়</TabsTrigger>
                <TabsTrigger value="expense" className="text-xs">খরচ</TabsTrigger>
                <TabsTrigger value="withdraw" className="text-xs">উত্তোলন</TabsTrigger>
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
                    <TableHead className="hidden md:table-cell">তারিখ</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="pl-6 font-mono text-sm">{t.id}</TableCell>
                      <TableCell className="text-sm">{t.type}</TableCell>
                      <TableCell className={`font-medium ${t.amount.startsWith('-') ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{t.amount}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{t.method}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{t.date}</TableCell>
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