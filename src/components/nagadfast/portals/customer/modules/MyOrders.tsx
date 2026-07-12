'use client';

import { Package, CheckCircle2, RotateCcw, Clock, Search, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট অর্ডার', value: '৪৫', change: 'জীবনব্যাপী', icon: Package, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'ডেলিভার্ড', value: '৩৮', change: '৮৪.৪%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রিটার্ন', value: '৪', change: '৮.৯%', icon: RotateCcw, bg: 'from-red-500 to-red-600' },
  { label: 'পেন্ডিং', value: '৩', change: 'ইন-ট্রানজিট', icon: Clock, bg: 'from-amber-500 to-amber-600' },
];

const orders = [
  { id: 'NF-২৪০১১৫', item: 'ওয়্যারলেস ইয়ারবাড', from: 'রহিম ইলেকট্রনিক্স', amount: '৳২,৪৫০', date: '১১ জানুয়ারি', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১০৮', item: 'USB-C চার্জার', from: 'টেক শপ বিডি', amount: '৳৪৫০', date: '১০ জানুয়ারি', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১০৩', item: 'কটন শার্ট', from: 'ফাতেমা ফ্যাশন', amount: '৳৮৫০', date: '০৮ জানুয়ারি', status: 'রিটার্ন', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { id: 'NF-২৪০১১৮', item: 'স্মার্টওয়াচ প্রো', from: 'গ্রিন মার্ট', amount: '৩,৫০০', date: '১২ জানুয়ারি', status: 'ইন-ট্রানজিট', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { id: 'NF-২৪০১২০', item: 'ল্যাপটপ স্ট্যান্ড', from: 'স্টাইল হাউজ', amount: '৳১,৮০০', date: '১২ জানুয়ারি', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { id: 'NF-২৪০০৯৫', item: 'হেডফোন স্ট্যান্ড', from: 'হোম ডেকোর', amount: '৳৬৫০', date: '০৫ জানুয়ারি', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০০৯০', item: 'বেসিক টি-শার্ট', from: 'ফাতেমা ফ্যাশন', amount: '৳৩৫০', date: '০৩ জানুয়ারি', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৯', item: 'জিন্স প্যান্ট', from: 'স্টাইল হাউজ', amount: '৳১,৫৫০', date: '১২ জানুয়ারি', status: 'পিকআপে অপেক্ষমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
];

export default function MyOrders() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">আমার অর্ডার</h1>
        <p className="text-sm text-muted-foreground mt-1">আপনার সকল অর্ডারের তালিকা ও স্ট্যাটাস</p>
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
            <CardTitle className="text-base">অর্ডার তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="অর্ডার আইডি খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="delivered" className="text-xs">ডেলিভার্ড</TabsTrigger>
                <TabsTrigger value="active" className="text-xs">চলমান</TabsTrigger>
                <TabsTrigger value="returned" className="text-xs">রিটার্ন</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">অর্ডার আইডি</TableHead>
                    <TableHead>পণ্য</TableHead>
                    <TableHead className="hidden md:table-cell">দোকান</TableHead>
                    <TableHead>পরিমাণ</TableHead>
                    <TableHead className="hidden sm:table-cell">তারিখ</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                    <TableHead className="pr-6">অ্যাকশন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell className="pl-6 font-mono text-sm">{o.id}</TableCell>
                      <TableCell className="font-medium">{o.item}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{o.from}</TableCell>
                      <TableCell className="font-medium">{o.amount}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{o.date}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={o.statusColor}>{o.status}</Badge>
                      </TableCell>
                      <TableCell className="pr-6">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Eye size={14} /></Button>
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