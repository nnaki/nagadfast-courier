'use client';

import { Building2, TrendingUp, Wallet, Clock, PieChart, ArrowRightLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'ফ্র্যাঞ্চাইজি পেমেন্ট', value: '৳১.২ কোটি', change: 'এই মাসে', icon: Building2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রেভিনিউ শেয়ার', value: '১২.৫%', change: 'গড় শেয়ার হার', icon: PieChart, bg: 'from-violet-500 to-violet-600' },
  { label: 'পেন্ডিং পেমেন্ট', value: '৳১৮ লক্ষ', change: '৮টি ফ্র্যাঞ্চাইজি', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সক্রিয় ফ্র্যাঞ্চাইজি', value: '২৪', change: '২টি নতুন এই মাসে', icon: Wallet, bg: 'from-sky-500 to-sky-600' },
];

const franchiseData = [
  { name: 'ঢাকা সেন্ট্রাল', code: 'FR-DH-01', revenue: '৳২৪.৫ লক্ষ', share: '১২%', payout: '৳২.৯৪ লক্ষ', delivered: '১,২৪০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', rating: 92 },
  { name: 'চট্টগ্রাম হাব', code: 'FR-CT-01', revenue: '৳১৮.২ লক্ষ', share: '১৩%', payout: '৳২.৩৭ লক্ষ', delivered: '৮৯০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', rating: 88 },
  { name: 'সিলেট এক্সপ্রেস', code: 'FR-SY-01', revenue: '৳৯.৮ লক্ষ', share: '১১%', payout: '৳১.০৮ লক্ষ', delivered: '৫২০', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', rating: 78 },
  { name: 'রাজশাহী জোন', code: 'FR-RJ-01', revenue: '৳৭.৫ লক্ষ', share: '১৪%', payout: '৳১.০৫ লক্ষ', delivered: '৪১০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', rating: 85 },
  { name: 'খুলনা সাউথ', code: 'FR-KH-01', revenue: '৳৬.২ লক্ষ', share: '১২%', payout: '৳৭৪,৪০০', delivered: '৩৩০', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', rating: 71 },
  { name: 'বরিশাল রিজিওন', code: 'FR-BS-01', revenue: '৳৪.১ লক্ষ', share: '১৩%', payout: '৳৫৩,৩০০', delivered: '২১৫', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', rating: 65 },
  { name: 'রংপুর নর্থ', code: 'FR-RP-01', revenue: '৳৫.৩ লক্ষ', share: '১১%', payout: '৳৫৮,৩০০', delivered: '২৮০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', rating: 74 },
];

export default function FranchiseSettlement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">ফ্র্যাঞ্চাইজি সেটেলমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">ফ্র্যাঞ্চাইজি রেভিনিউ শেয়ার ও পেমেন্ট</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="ফ্র্যাঞ্চাইজি খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <ArrowRightLeft size={14} />
            ব্যাচ পেমেন্ট
          </Button>
        </div>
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
          <CardTitle className="text-base">ফ্র্যাঞ্চাইজি সেটেলমেন্ট তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">ফ্র্যাঞ্চাইজি</TableHead>
                  <TableHead className="hidden md:table-cell">কোড</TableHead>
                  <TableHead>রেভিনিউ</TableHead>
                  <TableHead>শেয়ার</TableHead>
                  <TableHead>পেআউট</TableHead>
                  <TableHead className="hidden lg:table-cell">ডেলিভারি</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="hidden lg:table-cell">পারফরম্যান্স</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {franchiseData.map((f) => (
                  <TableRow key={f.code}>
                    <TableCell className="pl-6 font-medium">{f.name}</TableCell>
                    <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{f.code}</TableCell>
                    <TableCell className="font-mono text-sm">{f.revenue}</TableCell>
                    <TableCell className="text-sm">{f.share}</TableCell>
                    <TableCell className="font-mono text-sm font-medium">{f.payout}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{f.delivered} পার্সেল</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={f.statusColor}>{f.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <Progress value={f.rating} className="h-1.5 w-16" />
                        <span className="text-xs text-muted-foreground">{f.rating}%</span>
                      </div>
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