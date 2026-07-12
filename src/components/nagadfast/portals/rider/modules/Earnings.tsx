'use client';

import { TrendingUp, Package, Clock, Star, Calendar, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'এই মাসের আয়', value: '৳২৮,৪৫০', change: '+১৫.৩%', icon: TrendingUp, bg: 'from-green-500 to-green-600' },
  { label: 'মোট ডেলিভারি', value: '৪২৫', change: '+১৮.৭%', icon: Package, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় দৈনিক', value: '৳১,৪২০', change: '+৫.২%', icon: BarChart3, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় রেটিং', value: '৪.৮/৫', change: '+০.১', icon: Star, bg: 'from-sky-500 to-sky-600' },
];

const weeklyEarnings = [
  { day: 'শনিবার', deliveries: 24, earnings: '৳২,৮৮০', bonus: '৳৫০০', total: '৳৩,৩৮০' },
  { day: 'শুক্রবার', deliveries: 20, earnings: '৳২,৪০০', bonus: '৳০', total: '৳২,৪০০' },
  { day: 'বৃহস্পতিবার', deliveries: 22, earnings: '৳২,৬৪০', bonus: '৳৫০০', total: '৳৩,১৪০' },
  { day: 'বুধবার', deliveries: 18, earnings: '৳২,১৬০', bonus: '৳০', total: '৳২,১৬০' },
  { day: 'মঙ্গলবার', deliveries: 21, earnings: '৳২,৫২০', bonus: '৳০', total: '৳২,৫২০' },
  { day: 'সোমবার', deliveries: 16, earnings: '৳১,৯২০', bonus: '৳০', total: '৳১,৯২০' },
  { day: 'রবিবার', deliveries: 25, earnings: '৳৩,০০০', bonus: '৳৫০০', total: '৳৩,৫০০' },
];

const incentives = [
  { name: 'দৈনিক ২০+ ডেলিভারি বোনাস', target: '২০ পিস/দিন', reward: '৳৫০০', achieved: true },
  { name: 'সাপ্তাহিক ১০০+ ডেলিভারি', target: '১০০ পিস/সপ্তাহ', reward: '৳২,০০০', achieved: true },
  { name: 'মাসিক ৪০০+ ডেলিভারি', target: '৪০০ পিস/মাস', reward: '৳৫,০০০', achieved: false },
  { name: 'রেটিং ৪.৫+ বোনাস', target: '৪.৫+ গড় রেটিং', reward: '৳১,০০০', achieved: true },
];

export default function Earnings() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">আয়ের বিবরণ</h1>
        <p className="text-sm text-muted-foreground mt-1">আপনার কমিশন, বোনাস ও আয়ের বিস্তারিত</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar size={18} />সাপ্তাহিক আয়
            </CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-72 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">দিন</TableHead>
                    <TableHead>ডেলিভারি</TableHead>
                    <TableHead>কমিশন</TableHead>
                    <TableHead className="hidden sm:table-cell">বোনাস</TableHead>
                    <TableHead>মোট</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {weeklyEarnings.map((w) => (
                    <TableRow key={w.day}>
                      <TableCell className="pl-6 font-medium">{w.day}</TableCell>
                      <TableCell>{w.deliveries} পিস</TableCell>
                      <TableCell>{w.earnings}</TableCell>
                      <TableCell className="hidden sm:table-cell">{w.bonus}</TableCell>
                      <TableCell className="font-semibold text-green-600 dark:text-green-400">{w.total}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">ইনসেন্টিভ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {incentives.map((i) => (
              <div key={i.name} className="p-3 rounded-lg border bg-muted/30">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-sm">{i.name}</p>
                  {i.achieved ? (
                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px]">অর্জন</Badge>
                  ) : (
                    <Badge variant="outline" className="text-[10px]">চলমান</Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">লক্ষ্য: {i.target}</p>
                <p className="text-sm font-semibold text-green-600 dark:text-green-400 mt-1">পুরস্কার: {i.reward}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}