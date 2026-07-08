'use client';

import { MapPin, Wallet, Trophy, Clock, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'আজকের ডেলিভারি', value: '২৪', change: '+৩', icon: MapPin, bg: 'from-green-500 to-green-600' },
  { label: 'ওয়ালেট ব্যালেন্স', value: '৳৮,৪৫০', change: '৳২,৩০০ পেন্ডিং', icon: Wallet, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রেটিং', value: '৪.৮/৫', change: 'টপ ১০%', icon: Trophy, bg: 'from-amber-500 to-amber-600' },
  { label: 'অনলাইন সময়', value: '৬.৫ ঘণ্টা', change: 'গড় ৮ ঘণ্টা', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const activities = [
  { id: 'NF-২৪০১১৫', area: 'মিরপুর ১০', time: '২ ঘণ্টা আগে', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৪', area: 'ধানমন্ডি ২৭', time: '৩ ঘণ্টা আগে', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৩', area: 'উত্তরা সেক্টর ৭', time: '৫ ঘণ্টা আগে', status: 'রিটার্ন', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { id: 'NF-২৪০১১২', area: 'বনানী ১১', time: '৬ ঘণ্টা আগে', status: 'ডেলিভার্ড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১১', area: 'মোহাম্মদপুর', time: '৭ ঘণ্টা আগে', status: 'পিকআপ', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
];

export default function RiderDashboard() {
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
                <TableHead className="pl-6">অর্ডার আইডি</TableHead>
                <TableHead>এলাকা</TableHead>
                <TableHead>সময়</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="pl-6 font-mono text-sm">{a.id}</TableCell>
                  <TableCell>{a.area}</TableCell>
                  <TableCell className="text-muted-foreground">{a.time}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">স্মার্ট রুট অপ্টিমাইজেশন আপনার ডেলিভারি সময় ২০% কমাচ্ছে। আজ ৩টি অপ্টিমাইজড রুট প্রস্তাব দেওয়া হয়েছে।</p>
        </div>
      </div>
    </div>
  );
}