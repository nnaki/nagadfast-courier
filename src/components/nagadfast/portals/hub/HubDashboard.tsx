'use client';

import { PackageSearch, UserCheck, Truck, Clock, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'ইনকামিং পার্সেল', value: '৮৫০', change: '২৩০ বাকি আজ', icon: PackageSearch, bg: 'from-violet-500 to-violet-600' },
  { label: 'সর্ট সম্পন্ন', value: '৬২০', change: '৭৩% সম্পন্ন', icon: UserCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ডিসপ্যাচ', value: '৪৮০', change: 'আজকের', icon: Truck, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় প্রসেসিং', value: '৪৫ মিনিট', change: '-১২% উন্নতি', icon: Clock, bg: 'from-amber-500 to-amber-600' },
];

const activities = [
  { batch: 'ব্যাচ-০৪৭', from: 'গুলশান', count: '১২০ পিস', status: 'সর্টিং চলছে', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { batch: 'ব্যাচ-০৪৬', from: 'বনানী', count: '৯৫ পিস', status: 'সর্ট সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { batch: 'ব্যাচ-০৪৫', from: 'উত্তরা', count: '১৫০ পিস', status: 'রাইডার অ্যাসাইন', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { batch: 'ব্যাচ-০৪৪', from: 'মিরপুর', count: '৮০ পিস', status: 'ডিসপ্যাচ সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { batch: 'ব্যাচ-০৪৩', from: 'ধানমন্ডি', count: '১১০ পিস', status: 'ডিসপ্যাচ সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function HubDashboard() {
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
                <TableHead className="pl-6">ব্যাচ</TableHead>
                <TableHead>উৎস</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a) => (
                <TableRow key={a.batch}>
                  <TableCell className="pl-6 font-mono text-sm">{a.batch}</TableCell>
                  <TableCell>{a.from}</TableCell>
                  <TableCell className="font-medium">{a.count}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">স্মার্ট বেল অ্যাসাইনমেন্ট চালু আছে। AI রাইডার ক্যাপাসিটি ও রুট বিশ্লেষণ করে অটো অ্যাসাইন করছে।</p>
        </div>
      </div>
    </div>
  );
}