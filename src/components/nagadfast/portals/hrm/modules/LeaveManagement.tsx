'use client';

import { CalendarOff, Clock, CheckCircle2, AlertTriangle, Plus, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট ছুটি ব্যালেন্স', value: '১,১৪০ দিন', change: '২৮৫ কর্মীর', icon: CalendarOff, bg: 'from-pink-500 to-pink-600' },
  { label: 'আজকে ছুটিতে', value: '১২', change: '৫ জন অসুস্থ', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'অপেক্ষমান আবেদন', value: '৮', change: '৩টি জরুরি', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'এই মাসে অনুমোদিত', value: '৩৪', change: '৯৮% সময়মতো', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
];

const leaveRequests = [
  { name: 'রফিকুল ইসলাম', id: 'EMP-1005', type: 'অসুস্থ ছুটি', from: '১৩ জুলাই ২০২৫', to: '১৬ জুলাই ২০২৫', days: 4, reason: 'জ্বর ও শীতলতা', status: 'অনুমোদিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'মোঃ আলম হোসেন', id: 'EMP-1020', type: 'বার্ষিক ছুটি', from: '১৪ জুলাই ২০২৫', to: '১৯ জুলাই ২০২৫', days: 6, reason: 'পারিবারিক ভ্রমণ', status: 'অনুমোদিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'নাসরিন সুলতানা', id: 'EMP-1004', type: 'অর্ধ-দিবস ছুটি', from: '১৫ জুলাই ২০২৫', to: '১৫ জুলাই ২০২৫', days: 0.5, reason: 'ব্যক্তিগত কাজ', status: 'অপেক্ষমান', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { name: 'কামরুল হাসান', id: 'EMP-1035', type: 'অসুস্থ ছুটি', from: '১৫ জুলাই ২০২৫', to: '১৭ জুলাই ২০২৫', days: 3, reason: 'ডাক্তারের অ্যাপয়েন্টমেন্ট', status: 'অপেক্ষমান', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { name: 'তাসনিম আক্তার', id: 'EMP-1009', type: 'মাতৃত্বকালীন ছুটি', from: '১০ জুলাই ২০২৫', to: '০৮ অক্টোবর ২০২৫', days: 90, reason: 'মাতৃত্বকালীন ছুটি', status: 'অনুমোদিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'জাহিদ হাসান', id: 'EMP-1042', type: 'বার্ষিক ছুটি', from: '১৮ জুলাই ২০২৫', to: '২০ জুলাই ২০২৫', days: 3, reason: 'গ্রামের বাড়ি', status: 'অপেক্ষমান', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { name: 'রুমানা আক্তার', id: 'EMP-1018', type: 'বিশেষ ছুটি', from: '১২ জুলাই ২০২৫', to: '১২ জুলাই ২০২৫', days: 1, reason: 'বিয়ের অনুষ্ঠান', status: 'প্রত্যাখ্যাত', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { name: 'মোঃ ইব্রাহিম', id: 'EMP-1050', type: 'অসুস্থ ছুটি', from: '১৫ জুলাই ২০২৫', to: '১৫ জুলাই ২০২৫', days: 1, reason: 'চোখে সমস্যা', status: 'অপেক্ষমান', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
];

const leaveBalance = [
  { type: 'বার্ষিক ছুটি', total: 14, used: 6, available: 8, color: 'bg-sky-500' },
  { type: 'অসুস্থ ছুটি', total: 12, used: 3, available: 9, color: 'bg-emerald-500' },
  { type: 'বিশেষ ছুটি', total: 3, used: 1, available: 2, color: 'bg-violet-500' },
  { type: 'অর্ধ-দিবস ছুটি', total: 6, used: 2, available: 4, color: 'bg-amber-500' },
  { type: 'মাতৃত্বকালীন', total: 112, used: 90, available: 22, color: 'bg-pink-500' },
];

export default function LeaveManagement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">ছুটি ম্যানেজমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">ছুটি আবেদন, ব্যালেন্স ও অনুমোদন</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            নতুন আবেদন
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

      <Tabs defaultValue="requests">
        <TabsList>
          <TabsTrigger value="requests">ছুটি আবেদন</TabsTrigger>
          <TabsTrigger value="balance">ব্যালেন্স সামারি</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">ছুটি আবেদন তালিকা</CardTitle>
                <Input placeholder="আবেদন খুঁজুন..." className="w-48 h-9" />
              </div>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">কর্মী</TableHead>
                      <TableHead>ছুটির ধরন</TableHead>
                      <TableHead className="hidden md:table-cell">থেকে</TableHead>
                      <TableHead className="hidden md:table-cell">পর্যন্ত</TableHead>
                      <TableHead>দিন</TableHead>
                      <TableHead className="hidden lg:table-cell">কারণ</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveRequests.map((l) => (
                      <TableRow key={l.id}>
                        <TableCell className="pl-6 font-medium">{l.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">{l.type}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs text-muted-foreground whitespace-nowrap">{l.from}</TableCell>
                        <TableCell className="hidden md:table-cell text-xs text-muted-foreground whitespace-nowrap">{l.to}</TableCell>
                        <TableCell className="font-mono text-sm">{l.days}</TableCell>
                        <TableCell className="hidden lg:table-cell text-xs text-muted-foreground max-w-40 truncate">{l.reason}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={l.statusColor}>{l.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="balance" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">ছুটি ব্যালেন্স (প্রতি কর্মী গড়)</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">ছুটির ধরন</TableHead>
                    <TableHead>মোট</TableHead>
                    <TableHead>ব্যবহৃত</TableHead>
                    <TableHead>বাকি</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveBalance.map((l) => (
                    <TableRow key={l.type}>
                      <TableCell className="pl-6 font-medium">{l.type}</TableCell>
                      <TableCell className="font-mono text-sm">{l.total} দিন</TableCell>
                      <TableCell className="font-mono text-sm text-red-500">{l.used} দিন</TableCell>
                      <TableCell className="font-mono text-sm text-emerald-600 dark:text-emerald-400 font-medium">{l.available} দিন</TableCell>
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