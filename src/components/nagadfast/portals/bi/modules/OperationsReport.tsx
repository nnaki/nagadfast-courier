'use client';

import { Truck, Clock, Package, CheckCircle, XCircle, Timer, MapPin, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট ডেলিভারি', value: '২৪,৮০০', change: 'এই মাসে', icon: Package, bg: 'from-sky-500 to-sky-600' },
  { label: 'অন-টাইম ডেলিভারি', value: '৯৪.২%', change: '↑ ২.১% উন্নতি', icon: CheckCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় ডেলিভারি টাইম', value: '১.৮ দিন', change: 'গত মাস: ২.১ দিন', icon: Clock, bg: 'from-orange-500 to-orange-600' },
  { label: 'রিটার্ন রেট', value: '৪.৮%', change: '↓ ০.৫% উন্নতি', icon: XCircle, bg: 'from-red-500 to-red-600' },
];

const hubPerformance = [
  { hub: 'মিরপুর হাব', delivered: 4200, onTime: 96, avgTime: '১.৫ দিন', returns: 3.2, capacity: 88 },
  { hub: 'উত্তরা হাব', delivered: 3800, onTime: 94, avgTime: '১.৬ দিন', returns: 3.8, capacity: 92 },
  { hub: 'গুলশান হাব', delivered: 3200, onTime: 97, avgTime: '১.৪ দিন', returns: 2.5, capacity: 75 },
  { hub: 'চট্টগ্রাম হাব', delivered: 2800, onTime: 91, avgTime: '২.৩ দিন', returns: 5.2, capacity: 85 },
  { hub: 'সিলেট হাব', delivered: 1800, onTime: 93, avgTime: '২.০ দিন', returns: 4.5, capacity: 70 },
  { hub: 'রাজশাহী হাব', delivered: 1500, onTime: 89, avgTime: '২.৫ দিন', returns: 6.1, capacity: 65 },
];

const delayReasons = [
  { reason: 'ট্রাফিক জ্যাম', count: 850, pct: 35 },
  { reason: 'রাইডার অপ্রাপ্যতা', count: 620, pct: 26 },
  { reason: 'ঠিকানা ত্রুটি', count: 480, pct: 20 },
  { reason: 'খারাপ আবহাওয়া', count: 280, pct: 12 },
  { reason: 'গ্রাহক অনুপস্থিতি', count: 180, pct: 7 },
];

export default function OperationsReport() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 p-2.5">
            <Truck className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">অপারেশন রিপোর্ট</h2>
            <p className="text-sm text-muted-foreground">ডেলিভারি অপারেশন ও হাব পারফরম্যান্স</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Timer size={14} /> বিস্তারিত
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">হাব পারফরম্যান্স</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[420px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">হাব</TableHead>
                    <TableHead className="text-right">ডেলিভারি</TableHead>
                    <TableHead>অন-টাইম</TableHead>
                    <TableHead>গড় সময়</TableHead>
                    <TableHead>রিটার্ন</TableHead>
                    <TableHead className="pr-6">ক্যাপাসিটি</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hubPerformance.map((hub) => (
                    <TableRow key={hub.hub}>
                      <TableCell className="pl-6 font-medium">{hub.hub}</TableCell>
                      <TableCell className="text-right font-mono">{hub.delivered.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={hub.onTime >= 95
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : hub.onTime >= 90
                              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                              : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}
                        >
                          {hub.onTime}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{hub.avgTime}</TableCell>
                      <TableCell>
                        <span className={`text-sm ${hub.returns <= 4 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                          {hub.returns}%
                        </span>
                      </TableCell>
                      <TableCell className="pr-6">
                        <div className="flex items-center gap-2">
                          <Progress value={hub.capacity} className="h-2 w-14 [&>div]:bg-sky-500" />
                          <span className="text-sm">{hub.capacity}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle size={16} className="text-orange-500" />
              বিলম্বের কারণ
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {delayReasons.map((reason) => (
              <div key={reason.reason} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{reason.reason}</span>
                  <span className="text-muted-foreground">{reason.count}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={reason.pct * 2.5} className="h-2 flex-1 [&>div]:bg-orange-500" />
                  <span className="text-xs text-muted-foreground">{reason.pct}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}