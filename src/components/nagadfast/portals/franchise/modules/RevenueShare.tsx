'use client';

import { PieChart, DollarSign, TrendingUp, CalendarDays, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'মোট রেভিনিউ (মাস)', value: '৳৪.৫Cr', change: '১৮% বৃদ্ধি গত মাসের তুলনায়', icon: DollarSign, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ফ্র্যাঞ্চাইজি শেয়ার', value: '৳১.৩৫Cr', change: '৩০% শেয়ার হার', icon: PieChart, bg: 'from-amber-500 to-amber-600' },
  { label: 'কর্পোরেট শেয়ার', value: '৳৩.১৫Cr', change: '৭০% কর্পোরেট রেভিনিউ', icon: TrendingUp, bg: 'from-sky-500 to-sky-600' },
  { label: 'পেন্ডিং পেমেন্ট', value: '৳১২.৫L', change: '৫টি ফ্র্যাঞ্চাইজি', icon: CalendarDays, bg: 'from-red-500 to-red-600' },
];

const revenueData = [
  { franchise: 'ঢাকা সাউথ', code: 'FR-DH-001', revenue: '৳১৮.৫L', share: '৳৫.৫৫L', rate: '৩০%', settlement: 'সম্পন্ন', period: 'ডিসেম্বর ২০২৪' },
  { franchise: 'চট্টগ্রাম', code: 'FR-CT-001', revenue: '৳১২.৩L', share: '৳৩.৬৯L', rate: '৩০%', settlement: 'সম্পন্ন', period: 'ডিসেম্বর ২০২৪' },
  { franchise: 'সিলেট', code: 'FR-SL-001', revenue: '৳৭.৮L', share: '৳২.৩৪L', rate: '৩০%', settlement: 'সম্পন্ন', period: 'ডিসেম্বর ২০২৪' },
  { franchise: 'রাজশাহী', code: 'FR-RJ-001', revenue: '৳৯.২L', share: '৳২.৭৬L', rate: '৩০%', settlement: 'পেন্ডিং', period: 'ডিসেম্বর ২০২৪' },
  { franchise: 'খুলনা', code: 'FR-KH-001', revenue: '৫.৬L', share: '৳১.৬৮L', rate: '৩০%', settlement: 'পেন্ডিং', period: 'ডিসেম্বর ২০২৪' },
  { franchise: 'বরিশাল', code: 'FR-BS-001', revenue: '৩.৮L', share: '৳১.১৪L', rate: '৩০%', settlement: 'পেন্ডিং', period: 'নভেম্বর ২০২৪' },
  { franchise: 'রংপুর', code: 'FR-RP-001', revenue: '৪.৯L', share: '৳১.৪৭L', rate: '৩০%', settlement: 'সম্পন্ন', period: 'ডিসেম্বর ২০২৪' },
  { franchise: 'ময়মনসিংহ', code: 'FR-MY-001', revenue: '৳২.৪L', share: '৳০.৭২L', rate: '৩০%', settlement: 'অপেক্ষমান', period: 'নভেম্বর ২০২৪' },
];

const totalRevenue = 64.5; // in lakhs
const getSharePercent = (r: string) => {
  const num = parseFloat(r.replace('৳', ''));
  return Math.round((num / totalRevenue) * 100);
};

export default function RevenueShare() {
  const [search, setSearch] = useState('');
  const filtered = revenueData.filter(
    (r) => r.franchise.includes(search) || r.code.includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="রেভিনিউ শেয়ার"
        description="ফ্র্যাঞ্চাইজি রেভিনিউ শেয়ারিং ও সেটেলমেন্ট ব্যবস্থাপনা"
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
            <CardTitle className="text-base">রেভিনিউ শেয়ার বিবরণ</CardTitle>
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
                  <TableHead className="pl-6">কোড</TableHead>
                  <TableHead>ফ্র্যাঞ্চাইজি</TableHead>
                  <TableHead>মোট রেভিনিউ</TableHead>
                  <TableHead>ফ্র্যাঞ্চাইজি শেয়ার</TableHead>
                  <TableHead>শেয়ার হার</TableHead>
                  <TableHead>শেয়ার %</TableHead>
                  <TableHead>সেটেলমেন্ট</TableHead>
                  <TableHead className="pr-6">পিরিয়ড</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => (
                  <TableRow key={r.code}>
                    <TableCell className="pl-6 font-mono text-xs">{r.code}</TableCell>
                    <TableCell className="font-medium">{r.franchise}</TableCell>
                    <TableCell className="font-semibold">{r.revenue}</TableCell>
                    <TableCell className="font-semibold text-emerald-600 dark:text-emerald-400">{r.share}</TableCell>
                    <TableCell className="text-sm">{r.rate}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 min-w-[100px]">
                        <Progress value={getSharePercent(r.revenue)} className="h-2 flex-1" />
                        <span className="text-xs text-muted-foreground w-10">{getSharePercent(r.revenue)}%</span>
                      </div>
                    </TableCell>
                    <TableCell><StatusBadge status={r.settlement} /></TableCell>
                    <TableCell className="pr-6 text-muted-foreground text-sm">{r.period}</TableCell>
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