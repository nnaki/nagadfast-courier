'use client';

import { Package, MapPin, Wallet, Clock, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মোট পার্সেল', value: '১৮', change: 'এই মাসে', icon: Package, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'ট্র্যাকিং অ্যাক্টিভ', value: '৩', change: 'বর্তমানে', icon: MapPin, bg: 'from-teal-500 to-teal-600' },
  { label: 'ওয়ালেট ব্যালেন্স', value: '৳১,২৫০', change: 'রিফান্ড পেন্ডিং ৳৩৫০', icon: Wallet, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় ডেলিভারি', value: '২.১ দিন', change: '-১৫% উন্নতি', icon: Clock, bg: 'from-amber-500 to-amber-600' },
];

const activities = [
  { id: 'NF-২৪০১১৫', merchant: 'রহিম ইলেকট্রনিক্স', date: '০৫ জুলাই', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১০৮', merchant: 'ফাতেমা ফ্যাশন', date: '০৩ জুলাই', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১২০', merchant: 'টেক শপ বিডি', date: '০৭ জুলাই', status: 'ইন-ট্রানজিট', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { id: 'NF-২৪০১২২', merchant: 'হোম ডেকোর', date: '০৭ জুলাই', status: 'পিকআপে অপেক্ষমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { id: 'NF-২৪০০৯৫', merchant: 'বুক পয়েন্ট', date: '০১ জুলাই', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function CustomerDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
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
          <CardTitle className="text-base">সাম্প্রতিক কার্যক্রম</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">পার্সেল আইডি</TableHead>
                <TableHead>মার্চেন্ট</TableHead>
                <TableHead>তারিখ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="pl-6 font-mono text-sm">{a.id}</TableCell>
                  <TableCell>{a.merchant}</TableCell>
                  <TableCell className="text-muted-foreground">{a.date}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI সহায়তা সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">আপনার ডেলিভারি প্যাটার্ন অনুযায়ী সেরা ডেলিভারি সময় অনুমান করা হচ্ছে। প্রো-অ্যাক্টিভ আপডেট চালু আছে।</p>
        </div>
      </div>
    </div>
  );
}