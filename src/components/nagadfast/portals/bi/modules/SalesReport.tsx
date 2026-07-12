'use client';

import { DollarSign, TrendingUp, ShoppingCart, ArrowUpRight, BarChart3, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট বিক্রয়', value: '৳৪.২ কোটি', change: '↑ ১২% গত মাসের চেয়ে', icon: DollarSign, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'অর্ডার ভলিউম', value: '২৫,৬০০', change: '↑ ৮% বৃদ্ধি', icon: ShoppingCart, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় অর্ডার ভ্যালু', value: '৳১,৬৪০', change: '↑ ৩.৫%', icon: BarChart3, bg: 'from-orange-500 to-orange-600' },
  { label: 'রিটেনশন রেট', value: '৭২%', change: '↑ ৫% উন্নতি', icon: TrendingUp, bg: 'from-purple-500 to-purple-600' },
];

const categorySales = [
  { category: 'ফ্যাশন ও পোশাক', orders: 8500, revenue: '৳১.৪ কোটি', growth: 15, share: 33 },
  { category: 'ইলেকট্রনিক্স', orders: 5200, revenue: '৳৯৫ লক্ষ', growth: 10, share: 20 },
  { category: 'ফুড ও গ্রোসারি', orders: 4800, revenue: '৳৪৫ লক্ষ', growth: 22, share: 19 },
  { category: 'বই ও স্টেশনারি', orders: 3200, revenue: '৳২৮ লক্ষ', growth: 5, share: 13 },
  { category: 'হোম ও লিভিং', orders: 2100, revenue: '৳৫২ লক্ষ', growth: 18, share: 8 },
  { category: 'স্বাস্থ্য ও সৌন্দর্য', orders: 1800, revenue: '৩৫ লক্ষ', growth: 25, share: 7 },
];

const topMerchants = [
  { name: 'ফ্যাশন হাব লিমিটেড', orders: 2100, revenue: '৳৩৮ লক্ষ', growth: 18 },
  { name: 'টেকশপ বিডি', orders: 1850, revenue: '৳৩৫ লক্ষ', growth: 12 },
  { name: 'ফুড কোর্ট এক্সপ্রেস', orders: 1520, revenue: '৳২২ লক্ষ', growth: 20 },
  { name: 'বইফেরি ডটকম', orders: 1200, revenue: '৳১৫ লক্ষ', growth: 8 },
  { name: 'গ্রিন মার্ট', orders: 1050, revenue: '৳১২ লক্ষ', growth: 30 },
];

export default function SalesReport() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-2.5">
            <BarChart3 className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">সেলস রিপোর্ট</h2>
            <p className="text-sm text-muted-foreground">বিক্রয় বিশ্লেষণ ও ক্যাটাগরি পারফরম্যান্স</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <FileText size={14} /> এক্সপোর্ট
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
            <CardTitle className="text-base">ক্যাটাগরি অনুযায়ী বিক্রয়</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">ক্যাটাগরি</TableHead>
                    <TableHead className="text-right">অর্ডার</TableHead>
                    <TableHead>রেভিনিউ</TableHead>
                    <TableHead>বৃদ্ধি</TableHead>
                    <TableHead className="pr-6">শেয়ার</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categorySales.map((cat) => (
                    <TableRow key={cat.category}>
                      <TableCell className="pl-6 font-medium">{cat.category}</TableCell>
                      <TableCell className="text-right font-mono">{cat.orders.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">{cat.revenue}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <ArrowUpRight size={14} className="text-emerald-500" />
                          <span className="text-sm text-emerald-600 dark:text-emerald-400">{cat.growth}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="pr-6">
                        <div className="flex items-center gap-2">
                          <Progress value={cat.share} className="h-2 w-14 [&>div]:bg-emerald-500" />
                          <span className="text-sm">{cat.share}%</span>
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
            <CardTitle className="text-base">টপ 5 মার্চেন্ট</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">মার্চেন্ট</TableHead>
                    <TableHead className="text-right">অর্ডার</TableHead>
                    <TableHead>রেভিনিউ</TableHead>
                    <TableHead className="pr-6">বৃদ্ধি</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topMerchants.map((m, i) => (
                    <TableRow key={m.name}>
                      <TableCell className="pl-6">
                        <div className="flex items-center gap-2">
                          <span className="flex size-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-xs font-bold">
                            {i + 1}
                          </span>
                          <span className="font-medium">{m.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono">{m.orders.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">{m.revenue}</TableCell>
                      <TableCell className="pr-6">
                        <div className="flex items-center gap-1">
                          <ArrowUpRight size={14} className="text-emerald-500" />
                          <span className="text-sm text-emerald-600 dark:text-emerald-400">{m.growth}%</span>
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
    </div>
  );
}