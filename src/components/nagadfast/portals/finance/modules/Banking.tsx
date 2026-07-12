'use client';

import { Landmark, ArrowUpRight, ArrowDownLeft, Wallet, Clock, ArrowRightLeft, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট ব্যাংক ব্যালেন্স', value: '৳৩.৮ কোটি', change: '৪টি অ্যাকাউন্ট', icon: Landmark, bg: 'from-sky-500 to-sky-600' },
  { label: 'আজকের ইনফ্লো', value: '৳১২.৫ লক্ষ', change: '৮টি ট্রানজেকশন', icon: ArrowDownLeft, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আজকের আউটফ্লো', value: '৳৮.২ লক্ষ', change: '৫টি ট্রানজেকশন', icon: ArrowUpRight, bg: 'from-red-500 to-red-600' },
  { label: 'পেন্ডিং ট্রান্সফার', value: '৩', change: '৳৫.৪ লক্ষ', icon: Clock, bg: 'from-amber-500 to-amber-600' },
];

const bankAccounts = [
  { bank: 'ডেশটাইম ব্যাংক লিমিটেড', account: 'AC-****-4521', type: 'কারেন্ট', balance: '৳২.১ কোটি', branch: 'মতিঝিল', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { bank: 'সিটি ব্যাংক লিমিটেড', account: 'AC-****-8834', type: 'সঞ্চয়ী', balance: '৳৯৮.৫ লক্ষ', branch: 'গুলশান', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { bank: 'ইসলামী ব্যাংক বাংলাদেশ', account: 'AC-****-1247', type: 'কারেন্ট', balance: '৳৮৫.২ লক্ষ', branch: 'ধানমন্ডি', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { bank: 'ব্র্যাক ব্যাংক', account: 'AC-****-6690', type: 'ফিক্সড ডিপোজিট', balance: '৳৬৪.৩ লক্ষ', branch: 'উত্তরা', status: 'মেয়াদোত্তীর্ণ', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
];

const transactions = [
  { date: '১৫ জুলাই ২০২৫', ref: 'TRF-25-0715-01', description: 'মার্চেন্ট সেটেলমেন্ট - ব্যাচ', account: 'ডেশটাইম ****4521', type: 'আউটফ্লো', amount: '৳১৮,৫০,০০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১৫ জুলাই ২০২৫', ref: 'TRF-25-0715-02', description: 'COD কালেকশন জমা', account: 'সিটি ****8834', type: 'ইনফ্লো', amount: '৳৮,৫০,০০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১৫ জুলাই ২০২৫', ref: 'TRF-25-0715-03', description: 'পে-রোল ট্রান্সফার', account: 'ইসলামী ****1247', type: 'আউটফ্লো', amount: '৳৮৫,৫০,০০০', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { date: '১৪ জুলাই ২০২৫', ref: 'TRF-25-0714-01', description: 'ফ্র্যাঞ্চাইজি পেমেন্ট', account: 'ডেশটাইম ****4521', type: 'আউটফ্লো', amount: '৳১২,০০,০০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১৪ জুলাই ২০২৫', ref: 'TRF-25-0714-02', description: 'ফ্রেট রিসিভাবল', account: 'সিটি ****8834', type: 'ইনফ্লো', amount: '৳৫,২০,০০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১৩ জুলাই ২০২৫', ref: 'TRF-25-0713-01', description: 'VAT চালান জমা', account: 'ইসলামী ****1247', type: 'আউটফ্লো', amount: '৳৮,৮০,০০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১৩ জুলাই ২০২৫', ref: 'TRF-25-0713-02', description: 'COD কালেকশন জমা', account: 'ডেশটাইম ****4521', type: 'ইনফ্লো', amount: '৳১৪,২০,০০০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function Banking() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">ব্যাংকিং</h2>
          <p className="text-sm text-muted-foreground mt-0.5">ব্যাংক অ্যাকাউন্ট, ট্রান্সফার ও ট্রানজেকশন</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <ArrowRightLeft size={14} />
            ফান্ড ট্রান্সফার
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            নতুন ট্রানজেকশন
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

      <Tabs defaultValue="accounts">
        <TabsList>
          <TabsTrigger value="accounts">অ্যাকাউন্ট</TabsTrigger>
          <TabsTrigger value="transactions">ট্রানজেকশন</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">ব্যাংক অ্যাকাউন্ট তালিকা</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">ব্যাংক</TableHead>
                    <TableHead>অ্যাকাউন্ট</TableHead>
                    <TableHead>ধরন</TableHead>
                    <TableHead className="hidden md:table-cell">শাখা</TableHead>
                    <TableHead>ব্যালেন্স</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bankAccounts.map((a) => (
                    <TableRow key={a.account}>
                      <TableCell className="pl-6 font-medium">{a.bank}</TableCell>
                      <TableCell className="font-mono text-sm">{a.account}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{a.type}</Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">{a.branch}</TableCell>
                      <TableCell className="font-mono text-sm font-medium">{a.balance}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">সাম্প্রতিক ট্রানজেকশন</CardTitle>
                <Input placeholder="ট্রানজেকশন খুঁজুন..." className="w-48 h-9" />
              </div>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">তারিখ</TableHead>
                      <TableHead className="hidden md:table-cell">রেফারেন্স</TableHead>
                      <TableHead>বিবরণ</TableHead>
                      <TableHead className="hidden lg:table-cell">অ্যাকাউন্ট</TableHead>
                      <TableHead>ধরন</TableHead>
                      <TableHead>পরিমাণ</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((t) => (
                      <TableRow key={t.ref}>
                        <TableCell className="pl-6 text-xs text-muted-foreground whitespace-nowrap">{t.date}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs">{t.ref}</TableCell>
                        <TableCell className="font-medium text-sm">{t.description}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-xs text-muted-foreground">{t.account}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={t.type === 'ইনফ্লো' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>
                            {t.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm font-medium">{t.amount}</TableCell>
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
        </TabsContent>
      </Tabs>
    </div>
  );
}