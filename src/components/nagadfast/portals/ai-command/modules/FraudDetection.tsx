'use client';

import { ShieldAlert, ShieldCheck, AlertTriangle, Ban, Eye, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট ফেক অর্ডার ধরা', value: '১,৪২৩', change: 'সেপ্টেম্বর থেকে', icon: ShieldAlert, bg: 'from-red-500 to-red-600' },
  { label: 'আজকে ব্লক', value: '২৮', change: 'গতকাল: ১৯', icon: Ban, bg: 'from-orange-500 to-orange-600' },
  { label: 'ডিটেকশন রেট', value: '৯৭.৮%', change: 'AI মডেল v৩.২', icon: ShieldCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ফলস পজিটিভ', value: '০.৩%', change: 'গত সপ্তাহে', icon: TrendingDown, bg: 'from-purple-500 to-purple-600' },
];

const flaggedOrders = [
  { id: 'NF-৭৮৯৩৪', customer: 'রাহাত হোসেন', amount: '৳১৫,০০০', risk: 98, reason: 'বিকাশ নম্বর ব্লকলিস্টেড', time: '৫ মিনিট আগে', action: 'ব্লক' },
  { id: 'NF-৭৮৯২১', customer: 'সামিয়া আক্তার', amount: '৳৮,৫০০', risk: 92, reason: 'একই ঠিকানা ৫+ অর্ডার', time: '১২ মিনিট আগে', action: 'পর্যালোচনা' },
  { id: 'NF-৭৮৯১০', customer: 'মো. কামরুল', amount: '৳২২,০০০', risk: 89, reason: 'নতুন অ্যাকাউন্ট, হাই ভ্যালু', time: '২৫ মিনিট আগে', action: 'ব্লক' },
  { id: 'NF-৭৮৮৯৯', customer: 'তানভীর ইসলাম', amount: '৳৫,২০০', risk: 75, reason: 'IP অবস্থান মিলছে না', time: '৪৫ মিনিট আগে', action: 'পর্যালোচনা' },
  { id: 'NF-৭৮৮৮৭', customer: 'নুসরাত জাহান', amount: '৳১২,৮০০', risk: 71, reason: 'ফোন নম্বর ভেরিফায়েড নয়', time: '১ ঘণ্টা আগে', action: 'অপেক্ষা' },
  { id: 'NF-৭৮৮৭৫', customer: 'আল-আমিন', amount: '৳৩,৪০০', risk: 65, reason: 'অস্বাভাবিক সময়ে অর্ডার', time: '১.৫ ঘণ্টা আগে', action: 'অপেক্ষা' },
];

function getRiskColor(risk: number) {
  if (risk >= 90) return 'text-red-600 dark:text-red-400';
  if (risk >= 75) return 'text-orange-600 dark:text-orange-400';
  return 'text-yellow-600 dark:text-yellow-400';
}

function getRiskBg(risk: number) {
  if (risk >= 90) return '[&>div]:bg-red-500';
  if (risk >= 75) return '[&>div]:bg-orange-500';
  return '[&>div]:bg-yellow-500';
}

export default function FraudDetection() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <ShieldAlert className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              ফ্রড ডিটেকশন
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">রিয়েল-টাইম ফেক অর্ডার সনাক্তকরণ ও ব্লকিং</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Eye size={14} /> সব দেখুন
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
              <span className="text-xs text-muted-foreground">{kpi.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle size={16} className="text-orange-500" />
            সন্দেহজনক অর্ডার
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">অর্ডার আইডি</TableHead>
                  <TableHead>গ্রাহক</TableHead>
                  <TableHead>পরিমাণ</TableHead>
                  <TableHead>রিস্ক স্কোর</TableHead>
                  <TableHead>কারণ</TableHead>
                  <TableHead>সময়</TableHead>
                  <TableHead>অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flaggedOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="pl-6 font-mono text-sm">{order.id}</TableCell>
                    <TableCell className="font-medium">{order.customer}</TableCell>
                    <TableCell className="font-semibold">{order.amount}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <span className={`text-sm font-bold ${getRiskColor(order.risk)}`}>{order.risk}%</span>
                        <Progress value={order.risk} className={`h-1.5 ${getRiskBg(order.risk)}`} />
                      </div>
                    </TableCell>
                    <TableCell className="text-sm max-w-[180px] truncate">{order.reason}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{order.time}</TableCell>
                    <TableCell>
                      <Button
                        variant={order.action === 'ব্লক' ? 'destructive' : 'outline'}
                        size="sm"
                        className="h-7 text-xs"
                      >
                        {order.action}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <ShieldCheck size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI ফ্রড মডেল সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">গড় ডিটেকশন সময় 120ms। গত 30 দিনে ৳12.5 লক্ষ প্রতারণা প্রতিরোধ হয়েছে।</p>
        </div>
      </div>
    </div>
  );
}