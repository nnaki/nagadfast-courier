'use client';

import { ShoppingBag, Eye, TrendingUp, Star, Search, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট পণ্য', value: '৪৫', change: '+৮', icon: ShoppingBag, bg: 'from-orange-500 to-orange-600' },
  { label: 'মোট ভিউ', value: '৩,২৪০', change: '+২৮%', icon: Eye, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'মোট বিক্রি', value: '১৮৫', change: '+১৫.৪%', icon: TrendingUp, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় রেটিং', value: '৪.৫/৫', change: '+০.১', icon: Star, bg: 'from-sky-500 to-sky-600' },
];

const products = [
  { name: 'ওয়্যারলেস ইয়ারবাড প্রো', price: '৳১,২০০', sold: 45, rating: '৪.৬', views: 324, status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'স্মার্ট ফিটনেস ব্যান্ড', price: '৳২,৮০০', sold: 32, rating: '৪.৮', views: 512, status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'প্রিমিয়াম ব্লুটুথ স্পিকার', price: '৳৩,৫০০', sold: 28, rating: '৪.৪', views: 289, status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'ডেস্কটপ ল্যাম্প LED', price: '৳৯৫০', sold: 18, rating: '৪.২', views: 156, status: 'স্টক শেষ', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { name: 'ল্যাপটপ স্ট্যান্ড অ্যাডজাস্টেবল', price: '৳১,৮০০', sold: 24, rating: '৪.৭', views: 410, status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'ওয়্যারলেস চার্জার প্যাড', price: '৳৬৫০', sold: 15, rating: '৪.৩', views: 198, status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function NagadMartShop() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">NagadMart শপ</h1>
          <p className="text-sm text-muted-foreground mt-1">আপনার পণ্য নাগাদমার্টে তালিকাভুক্ত করুন ও পরিচালনা করুন</p>
        </div>
        <Button size="sm"><Package size={16} className="mr-1.5" />নতুন পণ্য যোগ করুন</Button>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত মাসের তুলনায়</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">পণ্য তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="পণ্য খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">পণ্যের নাম</TableHead>
                  <TableHead>মূল্য</TableHead>
                  <TableHead className="hidden sm:table-cell">বিক্রি</TableHead>
                  <TableHead className="hidden md:table-cell">রেটিং</TableHead>
                  <TableHead className="hidden md:table-cell">ভিউ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell className="pl-6 font-medium">{p.name}</TableCell>
                    <TableCell className="font-medium">{p.price}</TableCell>
                    <TableCell className="hidden sm:table-cell">{p.sold} পিস</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span className="text-sm">{p.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{p.views}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={p.statusColor}>{p.status}</Badge>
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