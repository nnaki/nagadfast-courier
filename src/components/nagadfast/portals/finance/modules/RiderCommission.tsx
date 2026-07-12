'use client';

import { Bike, Wallet, TrendingUp, Clock, Calculator, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট কমিশন', value: '৳৪৮.৫ লক্ষ', change: 'এই মাসে ৩৫০ জন', icon: Bike, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় কমিশন/রাইডার', value: '৳১,৩৮৬', change: 'গত মাসে ৳১,২৪০', icon: Calculator, bg: 'from-sky-500 to-sky-600' },
  { label: 'পেন্ডিং পেমেন্ট', value: '৳৮.২ লক্ষ', change: '৬২ জন রাইডার', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'বোনাস বিতরণ', value: '৳৩.৪ লক্ষ', change: '২৮ জন যোগ্য', icon: Wallet, bg: 'from-violet-500 to-violet-600' },
];

const commissionData = [
  { rider: 'করিম হোসেন', id: 'RID-1042', hub: 'মিরপুর', deliveries: '১৮৫', baseCommission: '৳৯,২৫০', bonus: '৳৫০০', deduction: '৳০', total: '৳৯,৭৫০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { rider: 'সাগর আলম', id: 'RID-0876', hub: 'ধানমন্ডি', deliveries: '১৬২', baseCommission: '৳৮,১০০', bonus: '৳৩০০', deduction: '৳২০০', total: '৳৮,২০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { rider: 'রাসেল মিয়া', id: 'RID-2103', hub: 'উত্তরা', deliveries: '২০৫', baseCommission: '৳১০,২৫০', bonus: '৳১,০০০', deduction: '৳০', total: '৳১১,২৫০', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { rider: 'নাসির উদ্দিন', id: 'RID-0534', hub: 'মোহাম্মদপুর', deliveries: '১৪৮', baseCommission: '৳৭,৪০০', bonus: '৳০', deduction: '৳৫০০', total: '৳৬,৯০০', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { rider: 'হাবিবুর রহমান', id: 'RID-1876', hub: 'বনানী', deliveries: '১৯৫', baseCommission: '৳৯,৭৫০', bonus: '৳৭৫০', deduction: '৳০', total: '৳১০,৫০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { rider: 'মোঃ আলী', id: 'RID-3201', hub: 'গুলশান', deliveries: '১৩০', baseCommission: '৳৬,৫০০', bonus: '৳০', deduction: '৳১,০০০', total: '৳৫,৫০০', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { rider: 'শাকিল আহমেদ', id: 'RID-2450', hub: 'মিরপুর', deliveries: '২২০', baseCommission: '৳১১,০০০', bonus: '৳১,৫০০', deduction: '৳০', total: '৳১২,৫০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

const commissionStructure = [
  { tier: 'সাধারণ', range: '১-১০০ পার্সেল', rate: '৳৫০/পার্সেল', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { tier: 'সিলভার', range: '১০১-১৫০ পার্সেল', rate: '৳৫৫/পার্সেল', color: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400' },
  { tier: 'গোল্ড', range: '১৫১-২০০ পার্সেল', rate: '৳৬০/পার্সেল', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { tier: 'প্লাটিনাম', range: '২০০+ পার্সেল', rate: '৳৬৫/পার্সেল', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
];

export default function RiderCommission() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">রাইডার কমিশন</h2>
          <p className="text-sm text-muted-foreground mt-0.5">রাইডার কমিশন ক্যালকুলেশন ও পেমেন্ট ট্র্যাকিং</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="রাইডার খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download size={14} />
            রিপোর্ট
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

      <Tabs defaultValue="list">
        <TabsList>
          <TabsTrigger value="list">কমিশন তালিকা</TabsTrigger>
          <TabsTrigger value="structure">কমিশন স্ট্রাকচার</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">রাইডার কমিশন তালিকা</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">রাইডার</TableHead>
                      <TableHead className="hidden md:table-cell">ID</TableHead>
                      <TableHead className="hidden md:table-cell">হাব</TableHead>
                      <TableHead>ডেলিভারি</TableHead>
                      <TableHead className="hidden lg:table-cell">মূল কমিশন</TableHead>
                      <TableHead className="hidden lg:table-cell">বোনাস</TableHead>
                      <TableHead>মোট</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {commissionData.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="pl-6 font-medium">{c.rider}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{c.id}</TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{c.hub}</TableCell>
                        <TableCell className="text-sm">{c.deliveries}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm">{c.baseCommission}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm text-emerald-600 dark:text-emerald-400">{c.bonus}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{c.total}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={c.statusColor}>{c.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="structure" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">কমিশন স্ল্যাব স্ট্রাকচার</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">টায়ার</TableHead>
                    <TableHead>পার্সেল রেঞ্জ</TableHead>
                    <TableHead>রেট</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {commissionStructure.map((s) => (
                    <TableRow key={s.tier}>
                      <TableCell className="pl-6">
                        <Badge variant="secondary" className={s.color}>{s.tier}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{s.range}</TableCell>
                      <TableCell className="font-mono text-sm font-medium">{s.rate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}