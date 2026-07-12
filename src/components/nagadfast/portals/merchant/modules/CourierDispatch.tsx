'use client';

import { Truck, Clock, CheckCircle2, Package, MapPin, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট ডিসপ্যাচ', value: '৩৮৪', change: '+১৫.৩%', icon: Truck, bg: 'from-orange-500 to-orange-600' },
  { label: 'পেন্ডিং ডিসপ্যাচ', value: '৪২', change: '-৪.১%', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'ডিসপ্যাচ সম্পন্ন', value: '৩৪২', change: '+১২.৮%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আজকের পার্সেল', value: '৫৮', change: '+২২%', icon: Package, bg: 'from-sky-500 to-sky-600' },
];

const dispatches = [
  { id: 'D-২৪০১১৫', rider: 'করিম হাওলাদার', parcels: 12, route: 'মিরপুর → মোহাম্মদপুর', status: 'ডিসপ্যাচ সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', time: '১০:৩০ AM' },
  { id: 'D-২৪০১১৪', rider: 'সোহেল রানা', parcels: 8, route: 'উত্তরা → টঙ্গী', status: 'পথে আছে', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', time: '১১:০০ AM' },
  { id: 'D-২৪০১১৩', rider: 'রফিকুল ইসলাম', parcels: 15, route: 'ধানমন্ডি → গুলশান', status: 'প্রস্তুতি চলছে', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', time: '১১:৩০ AM' },
  { id: 'D-২৪০১১২', rider: 'মাসুদ পারভেজ', parcels: 6, route: 'বনানী → নিকুঞ্জ', status: 'ডিসপ্যাচ সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', time: '০৯:৪৫ AM' },
  { id: 'D-২৪০১১১', rider: 'তানভীর আহমেদ', parcels: 10, route: 'মালিবাগ → খিলগাঁও', status: 'পথে আছে', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', time: '১০:১৫ AM' },
  { id: 'D-২৪০১১০', rider: 'জাহিদ হাসান', parcels: 20, route: 'যাত্রাবাড়ী → ডেমরা', status: 'ডিসপ্যাচ সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', time: '০৮:৩০ AM' },
];

export default function CourierDispatch() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">কুরিয়ার ডিসপ্যাচ</h1>
          <p className="text-sm text-muted-foreground mt-1">ডিসপ্যাচ পরিচালনা ও রাইডার রুট ট্র্যাকিং</p>
        </div>
        <Button size="sm"><Truck size={16} className="mr-1.5" />নতুন ডিসপ্যাচ</Button>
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
            <CardTitle className="text-base">ডিসপ্যাচ তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="ডিসপ্যাচ আইডি খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">ডিসপ্যাচ আইডি</TableHead>
                  <TableHead>রাইডার</TableHead>
                  <TableHead>পার্সেল</TableHead>
                  <TableHead className="hidden md:table-cell">রুট</TableHead>
                  <TableHead className="hidden sm:table-cell">সময়</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dispatches.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="pl-6 font-mono text-sm">{d.id}</TableCell>
                    <TableCell className="font-medium">{d.rider}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{d.parcels} পিস</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-muted-foreground" />
                        {d.route}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{d.time}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={d.statusColor}>{d.status}</Badge>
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