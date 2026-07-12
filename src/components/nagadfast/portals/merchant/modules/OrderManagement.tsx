'use client';

import { ShoppingCart, Filter, Download, Search, Eye, Truck, RotateCcw, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট অর্ডার', value: '১,২৮৪', change: '+১২.৫%', icon: ShoppingCart, bg: 'from-orange-500 to-orange-600' },
  { label: 'পেন্ডিং', value: '৮৬', change: '-৩.২%', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'ডেলিভার্ড', value: '৯৪৫', change: '+৮.৭%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রিটার্ন', value: '১২৩', change: '-৫.১%', icon: RotateCcw, bg: 'from-red-500 to-red-600' },
];

const orders = [
  { id: 'NF-২৪০১১৫', customer: 'রহিম ইলেকট্রনিক্স', phone: '০১৭১২-৩৪৫৬৭৮', amount: '৳২,৪৫০', area: 'মিরপুর, ঢাকা', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১২ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১১৪', customer: 'ফাতেমা ফ্যাশন', phone: '০১৮১১-২২৩৩৪৪', amount: '৳১,৮০০', area: 'ধানমন্ডি, ঢাকা', status: 'রিটার্ন', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: '১১ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১১৩', customer: 'টেক শপ বিডি', phone: '০১৯১৫-৬৭৮৯০১', amount: '৳৩,২০০', area: 'উত্তরা, ঢাকা', status: 'ইন-ট্রানজিট', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', date: '১১ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১১২', customer: 'হোম ডেকোর', phone: '০১৬১৩-৪৫৬৭৮৯', amount: '৳৯৫০', area: 'বনানী, ঢাকা', status: 'পিকআপে অপেক্ষমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', date: '১০ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১১১', customer: 'বুক পয়েন্ট', phone: '০১৫১৪-৫৬৭৮৯০', amount: '৳১,২৫০', area: 'মোহাম্মদপুর, ঢাকা', status: 'ক্যান্সেল', statusColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400', date: '১০ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১১০', customer: 'গ্রিন মার্ট', phone: '০১৭১৬-৭৮৯০১২', amount: '৳৪,১০০', area: 'গুলশান, ঢাকা', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '০৯ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১০৯', customer: 'স্টাইল হাউজ', phone: '০১৮১৭-৮৯০১২৩', amount: '৳২,৭৫০', area: 'মালিবাগ, ঢাকা', status: 'প্রসেসিং', statusColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400', date: '০৯ জানুয়ারি ২০২৫' },
  { id: 'NF-২৪০১০৮', customer: 'খাদ্য মহাল', phone: '০১৯১৮-৯০১২৩৪', amount: '৳৬৫০', area: 'খিলগাঁও, ঢাকা', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '০৮ জানুয়ারি ২০২৫' },
];

export default function OrderManagement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">অর্ডার ম্যানেজমেন্ট</h1>
          <p className="text-sm text-muted-foreground mt-1">সকল অর্ডার পরিচালনা ও ট্র্যাক করুন</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Filter size={16} className="mr-1.5" />ফিল্টার</Button>
          <Button variant="outline" size="sm"><Download size={16} className="mr-1.5" />এক্সপোর্ট</Button>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত মাসের তুলনায়</span>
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
              <Input placeholder="অর্ডার আইডি বা নাম খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="pending" className="text-xs">পেন্ডিং</TabsTrigger>
                <TabsTrigger value="transit" className="text-xs">ইন-ট্রানজিট</TabsTrigger>
                <TabsTrigger value="delivered" className="text-xs">ডেলিভার্ড</TabsTrigger>
                <TabsTrigger value="returned" className="text-xs">রিটার্ন</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">অর্ডার আইডি</TableHead>
                    <TableHead>গ্রাহক</TableHead>
                    <TableHead className="hidden md:table-cell">এরিয়া</TableHead>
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
                      <TableCell>
                        <div>
                          <p className="font-medium text-sm">{o.customer}</p>
                          <p className="text-xs text-muted-foreground">{o.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm">{o.area}</TableCell>
                      <TableCell className="font-medium">{o.amount}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{o.date}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={o.statusColor}>{o.status}</Badge>
                      </TableCell>
                      <TableCell className="pr-6">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Eye size={16} /></Button>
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