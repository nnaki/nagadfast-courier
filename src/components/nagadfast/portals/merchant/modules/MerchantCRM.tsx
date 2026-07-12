'use client';

import { PhoneCall, Users, Star, TrendingUp, Search, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট কাস্টমার', value: '২,৪৫৬', change: '+১৪.২%', icon: Users, bg: 'from-orange-500 to-orange-600' },
  { label: 'AI কল করা হয়েছে', value: '৮৪৫', change: '+৩২.১%', icon: PhoneCall, bg: 'from-purple-500 to-purple-600' },
  { label: 'গড় রেটিং', value: '৪.৬/৫', change: '+০.২', icon: Star, bg: 'from-amber-500 to-amber-600' },
  { label: 'পুনরায় কেনাকাটা', value: '৩৮%', change: '+৫.৩%', icon: TrendingUp, bg: 'from-emerald-500 to-emerald-600' },
];

const customers = [
  { name: 'আকবর আলী', phone: '০১৭১২-৩৪৫৬৭৮', orders: 18, totalSpent: '৳৪২,৩০০', lastOrder: '২ দিন আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'নাসরিন বেগম', phone: '০১৮১১-২২৩৩৪৪', orders: 24, totalSpent: '৳৬৮,৫০০', lastOrder: '১ দিন আগে', status: 'VIP', statusColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  { name: 'তানভীর হাসান', phone: '০১৯১৫-৬৭৮৯০১', orders: 7, totalSpent: '৳১২,৪৫০', lastOrder: '৫ দিন আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'শারমিন আক্তার', phone: '০১৬১৩-৪৫৬৭৮৯', orders: 3, totalSpent: '৳৪,২০০', lastOrder: '১৫ দিন আগে', status: 'নিষ্ক্রিয়', statusColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400' },
  { name: 'রাসেল মিয়া', phone: '০১৫১৪-৫৬৭৮৯০', orders: 31, totalSpent: '৳৮৫,৭০০', lastOrder: 'আজ', status: 'VIP', statusColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  { name: 'ফারহানা ইয়াসমিন', phone: '০১৭১৬-৭৮৯০১২', orders: 12, totalSpent: '৳২৮,৯০০', lastOrder: '৩ দিন আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function MerchantCRM() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">CRM + AI কল সেন্টার</h1>
          <p className="text-sm text-muted-foreground mt-1">কাস্টমার রিলেশন ম্যানেজমেন্ট ও AI-চালিত কল সেন্টার</p>
        </div>
        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
          <PhoneCall size={16} className="mr-1.5" />AI কল শুরু করুন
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত মাসের তুলনায়</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">কাস্টমার তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="নাম বা ফোন খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="active" className="text-xs">সক্রিয়</TabsTrigger>
                <TabsTrigger value="vip" className="text-xs">VIP</TabsTrigger>
                <TabsTrigger value="inactive" className="text-xs">নিষ্ক্রিয়</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">নাম</TableHead>
                    <TableHead className="hidden sm:table-cell">ফোন</TableHead>
                    <TableHead>অর্ডার</TableHead>
                    <TableHead>মোট খরচ</TableHead>
                    <TableHead className="hidden md:table-cell">শেষ অর্ডার</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                    <TableHead className="pr-6">অ্যাকশন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((c) => (
                    <TableRow key={c.phone}>
                      <TableCell className="pl-6">
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-muted-foreground sm:hidden">{c.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{c.phone}</TableCell>
                      <TableCell>{c.orders}</TableCell>
                      <TableCell className="font-medium">{c.totalSpent}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{c.lastOrder}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={c.statusColor}>{c.status}</Badge>
                      </TableCell>
                      <TableCell className="pr-6">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><MessageSquare size={14} /></Button>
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