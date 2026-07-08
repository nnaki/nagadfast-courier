'use client';

import { Store, ShoppingCart, TrendingUp, Clock, Package, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মোট অর্ডার', value: '১,২৮৪', change: '+১২.৫%', icon: ShoppingCart, bg: 'from-orange-500 to-orange-600' },
  { label: 'সক্রিয় পার্সেল', value: '৩৪২', change: '+৫.২%', icon: Package, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আয় (এমটিডি)', value: '৳৮,৪৫,০০০', change: '+১৮.৩%', icon: TrendingUp, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় ডেলিভারি সময়', value: '১.৪ দিন', change: '-৮%', icon: Clock, bg: 'from-amber-500 to-amber-600' },
];

const activities = [
  { id: 'NF-২৪০১১৫', customer: 'রহিম ইলেকট্রনিক্স', amount: '৳২,৪৫০', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৪', customer: 'ফাতেমা ফ্যাশন', amount: '৳১,৮০০', status: 'রিটার্ন', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { id: 'NF-২৪০১১৩', customer: 'টেক শপ বিডি', amount: '৳৩,২০০', status: 'ইন-ট্রানজিট', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { id: 'NF-২৪০১১২', customer: 'হোম ডেকোর', amount: '৳৯৫০', status: 'পিকআপে অপেক্ষমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { id: 'NF-২৪০১১১', customer: 'বুক পয়েন্ট', amount: '৳১,২৫০', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function MerchantDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* KPI Cards */}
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

      {/* Recent Activity Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সাম্প্রতিক কার্যক্রম</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">অর্ডার আইডি</TableHead>
                <TableHead>গ্রাহক</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="pl-6 font-mono text-sm">{a.id}</TableCell>
                  <TableCell>{a.customer}</TableCell>
                  <TableCell className="font-medium">{a.amount}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* AI Callout */}
      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI সহায়তা সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">আপনার অর্ডার প্যাটার্ন বিশ্লেষণ করে স্মার্ট সুপারিশ প্রদান করা হচ্ছে। ডেলিভারি অপ্টিমাইজেশন চালু আছে।</p>
        </div>
      </div>
    </div>
  );
}