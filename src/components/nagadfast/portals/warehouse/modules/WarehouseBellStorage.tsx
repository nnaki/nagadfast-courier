'use client';

import { Box, Package, Clock, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { PageHeader, StatusBadge } from '../../shared/PortalShared';

const kpis = [
  { label: 'বেল স্টোরেজ', value: '৪,৫২০', change: '৮৯% ক্যাপাসিটি ব্যবহৃত', icon: Box, bg: 'from-amber-500 to-amber-600' },
  { label: 'আউটবাউন্ড (আজ)', value: '১৮৯', change: 'রাইডার অপেক্ষমান', icon: Package, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'হোল্ড পার্সেল', value: '২৩', change: '৮টি ৭২ ঘণ্টার বেশি', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'গড় প্রসেসিং', value: '২.১ ঘণ্টা', change: 'রিসিভ থেকে বেল', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const zones = [
  { zone: 'Zone ১ (ঢাকা সাউথ)', capacity: 1200, used: 1089, parcels: 1089, outbound: 65, status: 'সক্রিয়' },
  { zone: 'Zone ২ (ঢাকা নর্থ)', capacity: 1000, used: 920, parcels: 920, outbound: 42, status: 'সক্রিয়' },
  { zone: 'Zone ৩ (চট্টগ্রাম)', capacity: 800, used: 680, parcels: 680, outbound: 35, status: 'সক্রিয়' },
  { zone: 'Zone ৪ (বিভাগীয়)', capacity: 1500, used: 1150, parcels: 1150, outbound: 28, status: 'সক্রিয়' },
  { zone: 'Zone ৫ (হোল্ড/রিটার্ন)', capacity: 500, used: 23, parcels: 23, outbound: 0, status: 'সক্রিয়' },
  { zone: 'Zone ৬ (ড্যামেজ)', capacity: 200, used: 18, parcels: 18, outbound: 0, status: 'সক্রিয়' },
];

const holdItems = [
  { parcel: 'PRC-88291', reason: 'ঠিকানা সমস্যা', since: '৩ দিন', merchant: 'আরিফ ট্রেডার্স', status: 'পেন্ডিং' },
  { parcel: 'PRC-88290', reason: 'মার্চেন্ট নির্দেশনা', since: '২ দিন', merchant: 'ফ্যাশন হাউস', status: 'পেন্ডিং' },
  { parcel: 'PRC-88289', reason: 'পেমেন্ট সমস্যা', since: '৪ দিন', merchant: 'ইলেকট্রো মার্ট', status: 'পেন্ডিং' },
  { parcel: 'PRC-88288', reason: 'ডেলিভারি ব্যর্থ (৩বার)', since: '৫ দিন', merchant: 'বই বিতান', status: 'পেন্ডিং' },
];

export default function WarehouseBellStorage() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader title="বেল স্টোরেজ" description="আউটবাউন্ড স্টোরেজ জোন ম্যানেজমেন্ট" />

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
        <CardHeader className="pb-3"><CardTitle className="text-base">জোন ওভারভিউ</CardTitle></CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">জোন</TableHead>
                <TableHead>ক্যাপাসিটি</TableHead>
                <TableHead>ব্যবহার</TableHead>
                <TableHead>পূরণ %</TableHead>
                <TableHead>পার্সেল</TableHead>
                <TableHead>আউটবাউন্ড</TableHead>
                <TableHead className="pr-6">স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {zones.map((z) => {
                const pct = Math.round((z.used / z.capacity) * 100);
                return (
                  <TableRow key={z.zone}>
                    <TableCell className="pl-6 font-medium">{z.zone}</TableCell>
                    <TableCell>{z.capacity.toLocaleString()}</TableCell>
                    <TableCell>{z.used.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 min-w-[120px]">
                        <Progress value={pct} className={`h-2 flex-1 ${pct > 90 ? '[&>div]:bg-red-500' : ''}`} />
                        <span className="text-xs text-muted-foreground w-10">{pct}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">{z.parcels.toLocaleString()}</TableCell>
                    <TableCell className="text-sm">{z.outbound}</TableCell>
                    <TableCell className="pr-6"><StatusBadge status={z.status} /></TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">হোল্ড পার্সেল</CardTitle></CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">পার্সেল</TableHead>
                <TableHead>কারণ</TableHead>
                <TableHead>মার্চেন্ট</TableHead>
                <TableHead>হোল্ড সময়</TableHead>
                <TableHead className="pr-6">স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {holdItems.map((h) => (
                <TableRow key={h.parcel}>
                  <TableCell className="pl-6 font-mono text-xs">{h.parcel}</TableCell>
                  <TableCell>{h.reason}</TableCell>
                  <TableCell className="text-sm">{h.merchant}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{h.since}</TableCell>
                  <TableCell className="pr-6"><StatusBadge status={h.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}