'use client';

import { CalendarCheck, Clock, UserCheck, UserX, AlertTriangle, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'আজকের উপস্থিতি', value: '২৬১', change: '৯৪% উপস্থিতি হার', icon: CalendarCheck, bg: 'from-pink-500 to-pink-600' },
  { label: 'বিলম্বিত', value: '১৫', change: 'গড় ১২ মিনিট', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'অনুপস্থিত', value: '৯', change: '৫ জন অসুস্থ', icon: UserX, bg: 'from-red-500 to-red-600' },
  { label: 'এই মাসের হার', value: '৯১.৪%', change: 'টার্গেট: ৯৫%', icon: UserCheck, bg: 'from-emerald-500 to-emerald-600' },
];

const todayAttendance = [
  { name: 'মোঃ আকবর আলী', id: 'EMP-1001', department: 'অপারেক্সশনস', checkIn: '০৮:৫৫', checkOut: '১৭:০২', hours: '৮:০৭', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'ফারহানা ইসলাম', id: 'EMP-1002', department: 'HR', checkIn: '০৯:০২', checkOut: '১৭:৩০', hours: '৮:২৮', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'তানভীর হাসান', id: 'EMP-1003', department: 'ফাইন্যান্স', checkIn: '০৯:১৫', checkOut: '—', hours: '—', status: 'বিলম্বিত', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'নাসরিন সুলতানা', id: 'EMP-1004', department: 'IT', checkIn: '০৮:৪৫', checkOut: '১৭:০০', hours: '৮:১৫', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'রফিকুল ইসলাম', id: 'EMP-1005', department: 'লজিস্টিক্স', checkIn: '—', checkOut: '—', hours: '—', status: 'অনুপস্থিত', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { name: 'সাবরিনা চৌধুরী', id: 'EMP-1006', department: 'মার্কেটিং', checkIn: '০৯:০৫', checkOut: '১৭:১৫', hours: '৮:১০', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'শাকিল আহমেদ', id: 'EMP-1008', department: 'ডেলিভারি', checkIn: '০৭:৩০', checkOut: '১৬:৩০', hours: '৯:০০', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'মোঃ শফিক', id: 'EMP-1007', department: 'সিকিউরিটি', checkIn: '০৬:০০', checkOut: '১৪:০০', hours: '৮:০০', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

const departmentAttendance = [
  { dept: 'অপারেক্সশনস', total: 85, present: 82, rate: 96 },
  { dept: 'ডেলিভারি', total: 120, present: 112, rate: 93 },
  { dept: 'IT', total: 25, present: 24, rate: 96 },
  { dept: 'HR', total: 15, present: 15, rate: 100 },
  { dept: 'ফাইন্যান্স', total: 12, present: 11, rate: 92 },
  { dept: 'অন্যান্য', total: 28, present: 17, rate: 61 },
];

export default function HRMAttendance() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">এটেন্ডেন্স</h2>
          <p className="text-sm text-muted-foreground mt-0.5">দৈনিক উপস্থিতি ট্র্যাকিং ও রিপোর্ট</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="কর্মী খুঁজুন..." className="w-48 h-9" />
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

      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="today">আজকের উপস্থিতি</TabsTrigger>
          <TabsTrigger value="department">বিভাগভিত্তিক</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">আজকের এটেন্ডেন্স — ১৫ জুলাই ২০২৫</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">নাম</TableHead>
                      <TableHead className="hidden md:table-cell">ID</TableHead>
                      <TableHead>বিভাগ</TableHead>
                      <TableHead>ইন</TableHead>
                      <TableHead>আউট</TableHead>
                      <TableHead className="hidden md:table-cell">ঘণ্টা</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {todayAttendance.map((a) => (
                      <TableRow key={a.id}>
                        <TableCell className="pl-6 font-medium">{a.name}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{a.id}</TableCell>
                        <TableCell className="text-sm">{a.department}</TableCell>
                        <TableCell className="font-mono text-sm">{a.checkIn}</TableCell>
                        <TableCell className="font-mono text-sm">{a.checkOut}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-sm text-muted-foreground">{a.hours}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="department" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">বিভাগভিত্তিক এটেন্ডেন্স হার</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {departmentAttendance.map((d) => (
                <div key={d.dept} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{d.dept}</span>
                      <span className="text-muted-foreground">({d.present}/{d.total})</span>
                    </div>
                    <span className={`font-mono font-medium ${d.rate >= 95 ? 'text-emerald-600 dark:text-emerald-400' : d.rate >= 90 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>
                      {d.rate}%
                    </span>
                  </div>
                  <Progress value={d.rate} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}