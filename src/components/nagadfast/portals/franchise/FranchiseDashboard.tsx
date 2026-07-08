'use client';

import { TrendingUp, PieChart, Package, Users, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মাসিক আয় শেয়ার', value: '৳১,২৫,০০০', change: '+৮% গত মাসের চেয়ে', icon: PieChart, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পার্সেল ভলিউম', value: '৩,৪২০', change: 'এই মাসে', icon: Package, bg: 'from-sky-500 to-sky-600' },
  { label: 'পারফরম্যান্স স্কোর', value: '৯২/১০০', change: 'টপ ১৫%', icon: TrendingUp, bg: 'from-amber-500 to-amber-600' },
  { label: 'সক্রিয় রাইডার', value: '১৮', change: '৫ জন নতুন', icon: Users, bg: 'from-teal-500 to-teal-600' },
];

const activities = [
  { metric: 'COD কালেকশন', value: '৳৪,৫০,০০০', period: 'এই সপ্তাহে', status: 'স্বাভাবিক', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { metric: 'ডেলিভারি রেট', value: '৯১.৫%', period: 'গত ৭ দিন', status: 'ভালো', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { metric: 'রিটার্ন রেট', value: '৬.২%', period: 'গত ৭ দিন', status: 'পর্যবেক্ষণ', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { metric: 'গড় পেমেন্ট', value: '২.৪ দিন', period: 'এই মাসে', status: 'স্বাভাবিক', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { metric: 'কাস্টমার রেটিং', value: '৪.৬/৫', period: 'গত ৩০ দিন', status: 'চমৎকার', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function FranchiseDashboard() {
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
                <TableHead className="pl-6">মেট্রিক</TableHead>
                <TableHead>মান</TableHead>
                <TableHead>সময়কাল</TableHead>
                <TableHead>মূল্যায়ন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.metric}</TableCell>
                  <TableCell className="font-mono text-sm">{a.value}</TableCell>
                  <TableCell className="text-muted-foreground">{a.period}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">পারফরম্যান্স ইনসাইট ও রেভিনিউ ফোরকাস্টিং চালু আছে। আপনার ফ্র্যাঞ্চাইজির জন্য কাস্টম রিপোর্ট তৈরি হচ্ছে।</p>
        </div>
      </div>
    </div>
  );
}