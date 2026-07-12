'use client';

import { Wallet, ArrowDownCircle, ArrowUpCircle, Clock, Banknote } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const kpis = [
  { label: 'ওয়ালেট ব্যালেন্স', value: '৳৮,৪৫০', change: 'উত্তোলন যোগ্য', icon: Wallet, bg: 'from-green-500 to-green-600' },
  { label: 'আজকের আয়', value: '৳১,২৫০', change: '৮টি ডেলিভারি', icon: ArrowDownCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পেন্ডিং', value: '৳৩,৪০০', change: '১২টি অর্ডার', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'মোট উত্তোলন', value: '৳২৪,৫০০', change: 'এই মাসে', icon: ArrowUpCircle, bg: 'from-sky-500 to-sky-600' },
];

const transactions = [
  { id: 'TXN-০০১', type: 'ডেলিভারি কমিশন', amount: '৳২৪০', date: 'আজ ১০:৩৫ AM', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-০০২', type: 'ডেলিভারি কমিশন', amount: '৳১৮০', date: 'আজ ১০:২০ AM', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-০০৩', type: 'বিকাশ উত্তোলন', amount: '-৳৫,০০০', date: 'গতকাল ৬:০০ PM', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-০০৪', type: 'ডেলিভারি কমিশন', amount: '৳৩১০', date: 'গতকাল ৪:১৫ PM', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-০০৫', type: 'বোনাস', amount: '৳৫০০', date: 'গতকাল ৯:০০ AM', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-০০৬', type: 'পেনাল্টি', amount: '-৳১০০', date: '২ দিন আগে', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function RiderWallet() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">ওয়ালেট</h1>
          <p className="text-sm text-muted-foreground mt-1">আপনার আয় ও উত্তোলন পরিচালনা</p>
        </div>
        <Button size="sm" className="bg-green-600 hover:bg-green-700">
          <Banknote size={16} className="mr-1.5" />টাকা উত্তোলন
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
              <span className="text-xs text-muted-foreground">{kpi.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">লেনদেন ইতিহাস</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">TXN আইডি</TableHead>
                  <TableHead>ধরন</TableHead>
                  <TableHead>পরিমাণ</TableHead>
                  <TableHead className="hidden sm:table-cell">তারিখ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="pl-6 font-mono text-sm">{t.id}</TableCell>
                    <TableCell className="text-sm">{t.type}</TableCell>
                    <TableCell className={`font-medium ${t.amount.startsWith('-') ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{t.amount}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{t.date}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={t.statusColor}>{t.status}</Badge>
                    </TableCell>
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