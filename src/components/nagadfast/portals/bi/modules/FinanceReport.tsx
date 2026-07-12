'use client';

import { Wallet, TrendingUp, CreditCard, ArrowUpRight, ArrowDownRight, PiggyBank, Receipt } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট রেভিনিউ', value: '৳৮.৫ কোটি', change: '↑ ১৫% গত মাসের চেয়ে', icon: Wallet, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'নেট প্রফিট', value: '৳১.২ কোটি', change: '↑ ২০% বৃদ্ধি', icon: TrendingUp, bg: 'from-purple-500 to-purple-600' },
  { label: 'COD সংগ্রহ', value: '৳৬.৮ কোটি', change: '৮০% মোট রেভিনিউ', icon: CreditCard, bg: 'from-sky-500 to-sky-600' },
  { label: 'খরচ', value: '৳৭.৩ কোটি', change: '↑ ৮% বৃদ্ধি', icon: Receipt, bg: 'from-orange-500 to-orange-600' },
];

const revenueBreakdown = [
  { source: 'ডেলিভারি চার্জ', amount: '৳৩.৮ কোটি', pct: 45, growth: 12 },
  { source: 'COD ফি', amount: '৳২.১ কোটি', pct: 25, growth: 18 },
  { source: 'এক্সপ্রেস চার্জ', amount: '৳১.২ কোটি', pct: 14, growth: 22 },
  { source: 'সাবস্ক্রিপশন', amount: '৳৮০ লক্ষ', pct: 9, growth: 35 },
  { source: 'অন্যান্য', amount: '৳৬০ লক্ষ', pct: 7, growth: 5 },
];

const expenseBreakdown = [
  { category: 'রাইডার পেমেন্ট', amount: '৳৩.২ কোটি', pct: 44, trend: '↑' },
  { category: 'ফিউল ও রক্ষণাবেক্ষণ', amount: '৳১.৫ কোটি', pct: 21, trend: '↑' },
  { category: 'প্রযুক্তি', amount: '৳৮৫ লক্ষ', pct: 12, trend: '→' },
  { category: 'মার্কেটিং', amount: '৬৫ লক্ষ', pct: 9, trend: '↓' },
  { category: 'অফিস ও প্রশাসন', amount: '৫০ লক্ষ', pct: 7, trend: '→' },
  { category: 'অন্যান্য', amount: '৬০ লক্ষ', pct: 7, trend: '↑' },
];

export default function FinanceReport() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Wallet className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">ফাইন্যান্স রিপোর্ট</h2>
            <p className="text-sm text-muted-foreground">রেভিনিউ, খরচ ও লাভ-ক্ষতি বিশ্লেষণ</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <PiggyBank size={14} /> এক্সপোর্ট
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-emerald-600 dark:text-emerald-400">রেভিনিউ বিভাজন</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">উৎস</TableHead>
                    <TableHead>পরিমাণ</TableHead>
                    <TableHead>শেয়ার</TableHead>
                    <TableHead className="pr-6">বৃদ্ধি</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {revenueBreakdown.map((r) => (
                    <TableRow key={r.source}>
                      <TableCell className="pl-6 font-medium">{r.source}</TableCell>
                      <TableCell className="font-semibold">{r.amount}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={r.pct * 2} className="h-2 w-14 [&>div]:bg-emerald-500" />
                          <span className="text-sm">{r.pct}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="pr-6">
                        <div className="flex items-center gap-1">
                          <ArrowUpRight size={14} className="text-emerald-500" />
                          <span className="text-sm text-emerald-600 dark:text-emerald-400">{r.growth}%</span>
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
            <CardTitle className="text-base text-orange-600 dark:text-orange-400">খরচ বিভাজন</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">ক্যাটাগরি</TableHead>
                    <TableHead>পরিমাণ</TableHead>
                    <TableHead>শেয়ার</TableHead>
                    <TableHead className="pr-6">ট্রেন্ড</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenseBreakdown.map((e) => (
                    <TableRow key={e.category}>
                      <TableCell className="pl-6 font-medium">{e.category}</TableCell>
                      <TableCell>{e.amount}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={e.pct * 2} className="h-2 w-14 [&>div]:bg-orange-500" />
                          <span className="text-sm">{e.pct}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="pr-6 text-lg">
                        <span className={e.trend === '↑' ? 'text-red-500' : e.trend === '↓' ? 'text-emerald-500' : 'text-muted-foreground'}>
                          {e.trend}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}