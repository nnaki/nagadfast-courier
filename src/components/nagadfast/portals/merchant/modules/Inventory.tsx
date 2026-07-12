'use client';

import { Package, AlertTriangle, TrendingUp, Boxes, Search, Plus, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট পণ্য', value: '২৪৫', change: '+৮', icon: Package, bg: 'from-orange-500 to-orange-600' },
  { label: 'স্টক আউট', value: '১২', change: '+৩', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'লো স্টক', value: '২৮', change: '-৫', icon: TrendingUp, bg: 'from-amber-500 to-amber-600' },
  { label: 'মোট ভ্যালু', value: '৳১২.৫L', change: '+১৫.২%', icon: Boxes, bg: 'from-emerald-500 to-emerald-600' },
];

const products = [
  { sku: 'SKU-০০১', name: 'ওয়্যারলেস ইয়ারবাড', category: 'ইলেকট্রনিক্স', stock: 45, price: '৳১,২০০', status: 'স্টক আছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { sku: 'SKU-০০২', name: 'স্মার্টওয়াচ প্রো', category: 'ইলেকট্রনিক্স', stock: 3, price: '৳৩,৫০০', status: 'লো স্টক', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { sku: 'SKU-০০৩', name: 'কটন শার্ট - এম', category: 'পোশাক', stock: 0, price: '৳৮৫০', status: 'স্টক আউট', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { sku: 'SKU-০০৪', name: 'বেসিক টি-শার্ট', category: 'পোশাক', stock: 120, price: '৳৩৫০', status: 'স্টক আছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { sku: 'SKU-০০৫', name: 'হেডফোন স্ট্যান্ড', category: 'আনুষাঙ্গিক', stock: 8, price: '৳৬৫০', status: 'লো স্টক', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { sku: 'SKU-০০৬', name: 'USB-C চার্জার', category: 'ইলেকট্রনিক্স', stock: 67, price: '৳৪৫০', status: 'স্টক আছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { sku: 'SKU-০০৭', name: 'ল্যাপটপ স্ট্যান্ড', category: 'আনুষাঙ্গিক', stock: 0, price: '৳১,৮০০', status: 'স্টক আউট', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { sku: 'SKU-০০৮', name: 'জিন্স প্যান্ট - ৩২', category: 'পোশাক', stock: 22, price: '৳১,৫৫০', status: 'স্টক আছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function Inventory() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">ইনভেন্টরি ম্যানেজমেন্ট</h1>
          <p className="text-sm text-muted-foreground mt-1">পণ্যের স্টক পরিচালনা করুন</p>
        </div>
        <Button size="sm"><Plus size={16} className="mr-1.5" />নতুন পণ্য যোগ</Button>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত সপ্তাহের তুলনায়</span>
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
                  <TableHead className="pl-6">SKU</TableHead>
                  <TableHead>পণ্যের নাম</TableHead>
                  <TableHead className="hidden md:table-cell">ক্যাটাগরি</TableHead>
                  <TableHead>স্টক</TableHead>
                  <TableHead>মূল্য</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.sku}>
                    <TableCell className="pl-6 font-mono text-sm">{p.sku}</TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{p.category}</TableCell>
                    <TableCell className="font-medium">{p.stock}</TableCell>
                    <TableCell>{p.price}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={p.statusColor}>{p.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Edit size={14} /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600"><Trash2 size={14} /></Button>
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