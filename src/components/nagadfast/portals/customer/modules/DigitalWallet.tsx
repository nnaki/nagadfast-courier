'use client';

import { Wallet, ArrowDownCircle, ArrowUpCircle, Plus, CreditCard, Smartphone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'ওয়ালেট ব্যালেন্স', value: '৳২,৮৫০', change: 'উপলব্ধ', icon: Wallet, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'রিফান্ড', value: '৳১,২০০', change: 'প্রক্রিয়াধীন', icon: ArrowDownCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ক্যাশব্যাক', value: '৳৩৪০', change: 'এই মাসে', icon: CreditCard, bg: 'from-amber-500 to-amber-600' },
  { label: 'মোট লেনদেন', value: '১২৮', change: 'জীবনব্যাপী', icon: ArrowUpCircle, bg: 'from-sky-500 to-sky-600' },
];

const transactions = [
  { id: 'TXN-C০০১', type: 'রিফান্ড', amount: '৳৮৫০', method: 'ওয়ালেট', date: '১০ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০২', type: 'পেমেন্ট', amount: '-৳২,৪৫০', method: 'ক্যাশ অন ডেলিভারি', date: '১১ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৩', type: 'ক্যাশব্যাক', amount: '৳১২০', method: 'ওয়ালেট', date: '১০ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৪', type: 'পেমেন্ট', amount: '-৳৪৫০', method: 'বিকাশ', date: '০৮ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'TXN-C০০৫', type: 'রিফান্ড', amount: '৳৩৫০', method: 'বিকাশ', date: '০৫ জানুয়ারি ২০২৫', status: 'প্রক্রিয়াধীন', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'TXN-C০০৬', type: 'ক্যাশব্যাক', amount: '৳২২০', method: 'ওয়ালেট', date: '০৩ জানুয়ারি ২০২৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function DigitalWallet() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">ডিজিটাল ওয়ালেট</h1>
          <p className="text-sm text-muted-foreground mt-1">আপনার ওয়ালেট ব্যালেন্স ও লেনদেন</p>
        </div>
        <Button size="sm"><Plus size={16} className="mr-1.5" />টাকা যোগ করুন</Button>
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

      <Card className="bg-gradient-to-r from-cyan-600 to-cyan-700 border-0 text-white">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1">
            <p className="text-cyan-100 text-sm">বর্তমান ব্যালেন্স</p>
            <p className="text-4xl font-bold mt-1">৳২,৮৫০</p>
            <div className="flex items-center gap-2 mt-3">
              <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 border-0">
                <Plus size={14} className="mr-1" />টপ-আপ
              </Button>
              <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 border-0">
                <Smartphone size={14} className="mr-1" />পাঠান
              </Button>
            </div>
          </div>
          <div className="flex size-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <Wallet size={32} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">লেনদেন ইতিহাস</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="credit" className="text-xs">আয়</TabsTrigger>
                <TabsTrigger value="debit" className="text-xs">খরচ</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-72 overflow-y-auto">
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