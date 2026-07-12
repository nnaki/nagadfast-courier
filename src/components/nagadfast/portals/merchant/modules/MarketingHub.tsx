'use client';

import { Megaphone, Users, TrendingUp, Mail, BarChart3, Target, Share2, Gift } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'সক্রিয় ক্যাম্পেইন', value: '৫', change: '+২', icon: Megaphone, bg: 'from-orange-500 to-orange-600' },
  { label: 'মোট রিচ', value: '১২.৫K', change: '+২৪.৮%', icon: Users, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রূপান্তর হার', value: '৪.২%', change: '+০.৮%', icon: TrendingUp, bg: 'from-amber-500 to-amber-600' },
  { label: 'ব্যয় (এমটিডি)', value: '৳১৫,০০০', change: '-৫%', icon: BarChart3, bg: 'from-sky-500 to-sky-600' },
];

const campaigns = [
  { name: 'বর্ষা সেল ২০২৫', type: 'SMS', reach: '৩,২৪০', conversion: '৫.১%', budget: '৳৫,০০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'নতুন কাস্টমার অফার', type: 'পুশ নোটিফিকেশন', reach: '৫,১২০', conversion: '৩.৮%', budget: '৳৩,০০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'দ স্পেশাল ডিসকাউন্ট', type: 'ফেসবুক অ্যাড', reach: '৮,৪৫০', conversion: '২.৯%', budget: '৳৮,০০০', status: 'সম্পন্ন', statusColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400' },
  { name: 'আকর্ষণীয় রিটার্ন পলিসি', type: 'ইমেইল', reach: '২,১০০', conversion: '৬.২%', budget: '৳১,৫০০', status: 'খসড়া', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'রেফারেল বোনাস', type: 'SMS + পুশ', reach: '১,৮৯০', conversion: '৭.৫%', budget: '৳২,০০০', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function MarketingHub() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">মার্কেটিং হাব</h1>
          <p className="text-sm text-muted-foreground mt-1">ক্যাম্পেইন তৈরি, প্রমোশন ও গ্রাহক এনগেজমেন্ট</p>
        </div>
        <Button size="sm"><Megaphone size={16} className="mr-1.5" />নতুন ক্যাম্পেইন</Button>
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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="sm:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">দ্রুত অ্যাকশন</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start text-sm"><Mail size={16} className="mr-2" />ইমেইল ব্লাস্ট</Button>
            <Button variant="outline" className="w-full justify-start text-sm"><Share2 size={16} className="mr-2" />SMS ক্যাম্পেইন</Button>
            <Button variant="outline" className="w-full justify-start text-sm"><Target size={16} className="mr-2" />প্রমো কোড তৈরি</Button>
            <Button variant="outline" className="w-full justify-start text-sm"><Gift size={16} className="mr-2" />কুপন ডিস্ট্রিবিউশন</Button>
          </CardContent>
        </Card>

        <Card className="sm:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">ক্যাম্পেইন তালিকা</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-72 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">নাম</TableHead>
                    <TableHead className="hidden sm:table-cell">টাইপ</TableHead>
                    <TableHead>রিচ</TableHead>
                    <TableHead className="hidden md:table-cell">রূপান্তর</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaigns.map((c) => (
                    <TableRow key={c.name}>
                      <TableCell className="pl-6 font-medium">{c.name}</TableCell>
                      <TableCell className="hidden sm:table-cell"><Badge variant="outline">{c.type}</Badge></TableCell>
                      <TableCell>{c.reach}</TableCell>
                      <TableCell className="hidden md:table-cell text-green-600 dark:text-green-400 font-medium">{c.conversion}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={c.statusColor}>{c.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}