'use client';

import { TrendingUp, Target, Clock, Award, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'গড় ডেলিভারি হার', value: '৮৬.১%', change: 'গত মাসে ৮৩.৪%', icon: Target, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় ডেলিভারি টাইম', value: '২.৪ দিন', change: 'টার্গেট: ২ দিন', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'শীর্ষ ফ্র্যাঞ্চাইজি', value: 'ঢাকা সাউথ', change: '৯২.৩% ডেলিভারি হার', icon: Award, bg: 'from-sky-500 to-sky-600' },
  { label: 'রিটার্ন হার', value: '৬.২%', change: 'গত মাসে ৭.১%', icon: TrendingUp, bg: 'from-red-500 to-red-600' },
];

const performanceData = [
  { franchise: 'ঢাকা সাউথ', code: 'FR-DH-001', delivery: 92.3, avgTime: '১.৮ দিন', returnRate: 4.2, parcels: '১,২৪০', nps: 85, trend: '↑', rank: 1 },
  { franchise: 'চট্টগ্রাম', code: 'FR-CT-001', delivery: 88.7, avgTime: '২.১ দিন', returnRate: 5.8, parcels: '৮৯০', nps: 78, trend: '↑', rank: 2 },
  { franchise: 'সিলেট', code: 'FR-SL-001', delivery: 87.2, avgTime: '২.৫ দিন', returnRate: 6.5, parcels: '৫৪০', nps: 82, trend: '→', rank: 3 },
  { franchise: 'রাজশাহী', code: 'FR-RJ-001', delivery: 84.5, avgTime: '২.৮ দিন', returnRate: 7.2, parcels: '৬২০', nps: 74, trend: '↑', rank: 4 },
  { franchise: 'রংপুর', code: 'FR-RP-001', delivery: 83.1, avgTime: '২.৯ দিন', returnRate: 6.9, parcels: '৩৫০', nps: 71, trend: '↓', rank: 5 },
  { franchise: 'খুলনা', code: 'FR-KH-001', delivery: 82.4, avgTime: '৩.০ দিন', returnRate: 7.8, parcels: '৪১০', nps: 69, trend: '→', rank: 6 },
  { franchise: 'বরিশাল', code: 'FR-BS-001', delivery: 79.6, avgTime: '৩.২ দিন', returnRate: 8.5, parcels: '২৮০', nps: 65, trend: '↑', rank: 7 },
  { franchise: 'ময়মনসিংহ', code: 'FR-MY-001', delivery: 0, avgTime: '—', returnRate: 0, parcels: '১৯০', nps: 0, trend: '—', rank: '—' },
];

const trendClass = (t: string) => {
  if (t === '↑') return 'text-emerald-600 dark:text-emerald-400';
  if (t === '↓') return 'text-red-600 dark:text-red-400';
  return 'text-muted-foreground';
};

const deliveryBadge = (d: number) => {
  if (d >= 90) return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
  if (d >= 80) return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
  return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
};

export default function PerformanceMetrics() {
  const [search, setSearch] = useState('');
  const filtered = performanceData.filter(
    (p) => p.franchise.includes(search) || p.code.includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="পারফরম্যান্স মেট্রিক্স"
        description="ফ্র্যাঞ্চাইজি পারফরম্যান্স বিশ্লেষণ ও র‍্যাঙ্কিং"
      />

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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <CardTitle className="text-base">ফ্র্যাঞ্চাইজি র‍্যাঙ্কিং</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="ফ্র্যাঞ্চাইজি খুঁজুন..."
                className="pl-9 h-8 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[500px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6 w-16">র‍্যাঙ্ক</TableHead>
                  <TableHead>ফ্র্যাঞ্চাইজি</TableHead>
                  <TableHead>ডেলিভারি হার</TableHead>
                  <TableHead>গড় টাইম</TableHead>
                  <TableHead>রিটার্ন</TableHead>
                  <TableHead>পার্সেল</TableHead>
                  <TableHead>NPS</TableHead>
                  <TableHead className="pr-6">ট্রেন্ড</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.code}>
                    <TableCell className="pl-6">
                      {p.rank === '—' ? '—' : (
                        <span className="inline-flex items-center justify-center size-7 rounded-full bg-muted text-xs font-bold">
                          {p.rank}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className="font-medium">{p.franchise}</span>
                        <span className="text-xs text-muted-foreground ml-2">{p.code}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {p.delivery > 0 ? (
                        <div className="flex items-center gap-2 min-w-[120px]">
                          <Progress value={p.delivery} className="h-2 flex-1" />
                          <Badge variant="secondary" className={deliveryBadge(p.delivery)}>{p.delivery}%</Badge>
                        </div>
                      ) : (
                        <Badge variant="secondary">নতুন</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm">{p.avgTime}</TableCell>
                    <TableCell>
                      {p.returnRate > 0 ? (
                        <span className="text-sm">{p.returnRate}%</span>
                      ) : '—'}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{p.parcels}</TableCell>
                    <TableCell>
                      {p.nps > 0 ? (
                        <Badge variant={p.nps >= 80 ? 'secondary' : 'outline'} className={p.nps >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : ''}>
                          {p.nps}
                        </Badge>
                      ) : '—'}
                    </TableCell>
                    <TableCell className="pr-6">
                      <span className={`font-bold ${trendClass(p.trend)}`}>{p.trend}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}