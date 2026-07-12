'use client';

import { BookOpen, TrendingUp, TrendingDown, ArrowLeftRight, FileText, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট আসবাবপত্র', value: '৳১২.৪ কোটি', change: 'ব্যালেন্স শিট', icon: BookOpen, bg: 'from-sky-500 to-sky-600' },
  { label: 'আয় (এমটিডি)', value: '৳৪.২ কোটি', change: '+২২% বৃদ্ধি', icon: TrendingUp, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ব্যয় (এমটিডি)', value: '৳৩.১ কোটি', change: '৭৩.৮% আয়ের তুলনায়', icon: TrendingDown, bg: 'from-red-500 to-red-600' },
  { label: 'আজকের এন্ট্রি', value: '৪৭', change: '১২টি পেন্ডিং', icon: ArrowLeftRight, bg: 'from-amber-500 to-amber-600' },
];

const ledgerEntries = [
  { date: '১৫ জুলাই ২০২৫', voucher: 'JV-2025-0715', account: 'COD রিসিভাবল', description: 'রহিম ইলেকট্রনিক্স - COD সংগ্রহ', debit: '৳২,৪৫,০০০', credit: '—', balance: '৳২,৪৫,০০০', type: 'জার্নাল', typeColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { date: '১৫ জুলাই ২০২৫', voucher: 'PV-2025-0715', account: 'ক্যাশ ইন হ্যান্ড', description: 'COD নগদ জমা - মিরপুর হাব', debit: '৳৮,৫০,০০০', credit: '—', balance: '৳১০,৯৫,০০০', type: 'পেমেন্ট', typeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { date: '১৫ জুলাই ২০২৫', voucher: 'RV-2025-0715', account: 'মার্চেন্ট পেবল', description: 'ফাতেমা ফ্যাশন - সেটেলমেন্ট', debit: '—', credit: '৳১,২৫,৯৩০', balance: '—', type: 'রিসিপ্ট', typeColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400' },
  { date: '১৪ জুলাই ২০২৫', voucher: 'JV-2025-0714', account: 'রাইডার পেবল', description: 'রাইডার কমিশন - জুন ২য় সপ্তাহ', debit: '—', credit: '৳৪,৮৫,০০০', balance: '—', type: 'জার্নাল', typeColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { date: '১৪ জুলাই ২০২৫', voucher: 'CV-2025-0714', account: 'ফ্র্যাঞ্চাইজি পেবল', description: 'ঢাকা সেন্ট্রাল - জুন রেভিনিউ শেয়ার', debit: '—', credit: '৳২,৯৪,০০০', balance: '—', type: 'কন্ট্রা', typeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { date: '১৪ জুলাই ২০২৫', voucher: 'PV-2025-0714', account: 'ফ্রেট এক্সপেন্স', description: 'ইন্টার-হাব ট্রান্সফার খরচ - জুলাই', debit: '৳১,২০,০০০', credit: '—', balance: '—', type: 'পেমেন্ট', typeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { date: '১৩ জুলাই ২০২৫', voucher: 'JV-2025-0713', account: 'স্যালারি এক্সপেন্স', description: 'জুন মাসের বেতন বিতরণ', debit: '৳৮৫.৫ লক্ষ', credit: '—', balance: '—', type: 'জার্নাল', typeColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { date: '১৩ জুলাই ২০২৫', voucher: 'RV-2025-0713', account: 'সার্ভিস রেভিনিউ', description: 'মাসিক ডেলিভারি চার্জ - জুন', debit: '—', credit: '৳১২.৮ লক্ষ', balance: '—', type: 'রিসিপ্ট', typeColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400' },
];

const accountChart = [
  { code: '১০০০', name: 'সম্পদ', type: 'সম্পদ', subAccounts: 12, balance: '৳১২.৪ কোটি', nature: 'ডেবিট' },
  { code: '১০০১', name: 'ক্যাশ ইন হ্যান্ড', type: 'সম্পদ', subAccounts: 4, balance: '৳২৪.৫ লক্ষ', nature: 'ডেবিট' },
  { code: '১০০২', name: 'ব্যাংক ব্যালেন্স', type: 'সম্পদ', subAccounts: 6, balance: '৳৩.৮ কোটি', nature: 'ডেবিট' },
  { code: '২০০০', name: 'দায়', type: 'দায়', subAccounts: 8, balance: '৳৪.৫ কোটি', nature: 'ক্রেডিট' },
  { code: '২০০১', name: 'মার্চেন্ট পেবল', type: 'দায়', subAccounts: 3, balance: '৳৪৫ লক্ষ', nature: 'ক্রেডিট' },
  { code: '৩০০০', name: 'ইক্যুইটি', type: 'ইক্যুইটি', subAccounts: 5, balance: '৳৭.৯ কোটি', nature: 'ক্রেডিট' },
  { code: '৪০০০', name: 'আয়', type: 'আয়', subAccounts: 6, balance: '৳৪.২ কোটি', nature: 'ক্রেডিট' },
  { code: '৫০০০', name: 'ব্যয়', type: 'ব্যয়', subAccounts: 15, balance: '৳৩.১ কোটি', nature: 'ডেবিট' },
];

export default function GeneralLedger() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">জেনারেল লেজার</h2>
          <p className="text-sm text-muted-foreground mt-0.5">অ্যাকাউন্টিং এন্ট্রি ও আর্থিক লেনদেন</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="অ্যাকাউন্ট খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button size="sm" className="gap-1.5">
            <FileText size={14} />
            নতুন এন্ট্রি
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

      <Tabs defaultValue="entries">
        <TabsList>
          <TabsTrigger value="entries">লেজার এন্ট্রি</TabsTrigger>
          <TabsTrigger value="chart">চার্ট অফ অ্যাকাউন্টস</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">সাম্প্রতিক লেজার এন্ট্রি</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">তারিখ</TableHead>
                      <TableHead className="hidden md:table-cell">ভাউচার</TableHead>
                      <TableHead>অ্যাকাউন্ট</TableHead>
                      <TableHead className="hidden lg:table-cell">বিবরণ</TableHead>
                      <TableHead>ডেবিট</TableHead>
                      <TableHead>ক্রেডিট</TableHead>
                      <TableHead className="hidden md:table-cell">ধরন</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ledgerEntries.map((e, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 text-xs text-muted-foreground whitespace-nowrap">{e.date}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs">{e.voucher}</TableCell>
                        <TableCell className="font-medium text-sm">{e.account}</TableCell>
                        <TableCell className="hidden lg:table-cell text-xs text-muted-foreground max-w-48 truncate">{e.description}</TableCell>
                        <TableCell className="font-mono text-sm text-emerald-600 dark:text-emerald-400">{e.debit}</TableCell>
                        <TableCell className="font-mono text-sm text-red-500">{e.credit}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          <Badge variant="secondary" className={e.typeColor}>{e.type}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chart" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">চার্ট অফ অ্যাকাউন্টস</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">কোড</TableHead>
                      <TableHead>অ্যাকাউন্ট</TableHead>
                      <TableHead>ধরন</TableHead>
                      <TableHead className="hidden md:table-cell">সাব-অ্যাকাউন্ট</TableHead>
                      <TableHead>ব্যালেন্স</TableHead>
                      <TableHead>প্রকৃতি</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {accountChart.map((a) => (
                      <TableRow key={a.code}>
                        <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{a.code}</TableCell>
                        <TableCell className="font-medium">{a.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{a.type}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{a.subAccounts}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{a.balance}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={a.nature === 'ডেবিট' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}>{a.nature}</Badge>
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