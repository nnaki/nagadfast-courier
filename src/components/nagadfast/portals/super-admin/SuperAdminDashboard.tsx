'use client';

import { Store, Bike, Activity, AlertTriangle, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মোট মার্চেন্ট', value: '২,৮৪৫', change: '+৪২ এই মাসে', icon: Store, bg: 'from-orange-500 to-orange-600' },
  { label: 'সক্রিয় রাইডার', value: '১,২৫৬', change: '৮৯% অনলাইন', icon: Bike, bg: 'from-green-500 to-green-600' },
  { label: 'আজকের অর্ডার', value: '১৪,২৩০', change: '+১২% গতকালের চেয়ে', icon: Activity, bg: 'from-sky-500 to-sky-600' },
  { label: 'সমস্যা অ্যালার্ট', value: '৭', change: '৩টি ক্রিটিক্যাল', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
];

const activities = [
  { hub: 'মিরপুর হাব', metric: 'প্যাকেজ সর্টিং', value: '২,৪৫০ পিস', time: '৫ মিনিট আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { hub: 'উত্তরা হাব', metric: 'রাইডার শর্টেজ', value: '১২ জন প্রয়োজন', time: '১৫ মিনিট আগে', status: 'সতর্ক', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { hub: 'ধানমন্ডি হাব', metric: 'COD কালেকশন', value: '৳৪,২৫,০০০', time: '৩০ মিনিট আগে', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { hub: 'বনানী হাব', metric: 'রিটার্ন রেট', value: '৮.৫%', time: '১ ঘণ্টা আগে', status: 'পর্যবেক্ষণ', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { hub: 'মোহাম্মদপুর হাব', metric: 'ডেলিভারি রেট', value: '৯৪.২%', time: '২ ঘণ্টা আগে', status: 'স্বাভাবিক', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function SuperAdminDashboard() {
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
                <TableHead className="pl-6">হাব/ইউনিট</TableHead>
                <TableHead>মেট্রিক</TableHead>
                <TableHead>মান</TableHead>
                <TableHead>সময়</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.hub}</TableCell>
                  <TableCell>{a.metric}</TableCell>
                  <TableCell className="font-mono text-sm">{a.value}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">১৭টি AI মডিউল সক্রিয়। ফেক অর্ডার ডিটেকশন, রুট অপ্টিমাইজেশন, ডিমান্ড ফোরকাস্টিং সব চালু আছে।</p>
        </div>
      </div>
    </div>
  );
}