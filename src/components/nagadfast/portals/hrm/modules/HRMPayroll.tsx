'use client';

import { Wallet, Users, CalendarCheck, Clock, Download, Banknote } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট পে-রোল', value: '৳৮৫.৫ লক্ষ', change: 'জুলাই ২০২৫', icon: Wallet, bg: 'from-pink-500 to-pink-600' },
  { label: 'গড় বেতন', value: '৳৩০,০০০', change: 'মাসিক গড়', icon: Banknote, bg: 'from-sky-500 to-sky-600' },
  { label: 'প্রসেসড', value: '৯২%', change: '২৬২ জন সম্পন্ন', icon: CalendarCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পেন্ডিং', value: '২৩', change: '৫টি ত্রুটি', icon: Clock, bg: 'from-red-500 to-red-600' },
];

const salaryData = [
  { name: 'মোঃ আকবর আলী', department: 'অপারেশনস', basic: '৳৩৫,০০০', overtime: '৳২,৫০০', bonus: '৳১,০০০', deduction: '৳৩,৫০০', net: '৳৩৫,০০০', paid: true },
  { name: 'ফারহানা ইসলাম', department: 'HR', basic: '৳৩২,০০০', overtime: '৳০', bonus: '৳২,০০০', deduction: '৳৩,২০০', net: '৳৩০,৮০০', paid: true },
  { name: 'তানভীর হাসান', department: 'ফাইন্যান্স', basic: '৳২৫,০০০', overtime: '৳১,৫০০', bonus: '৳০', deduction: '৳২,৫০০', net: '৳২৪,০০০', paid: true },
  { name: 'নাসরিন সুলতানা', department: 'IT', basic: '৳৪৫,০০০', overtime: '৳৩,০০০', bonus: '৳৫,০০০', deduction: '৳৪,৫০০', net: '৳৪৮,৫০০', paid: false },
  { name: 'রফিকুল ইসলাম', department: 'লজিস্টিক্স', basic: '৳২৮,০০০', overtime: '৳১,০০০', bonus: '৳০', deduction: '৳২,৮০০', net: '৳২৬,২০০', paid: false },
  { name: 'সাবরিনা চৌধুরী', department: 'মার্কেটিং', basic: '৳২২,০০০', overtime: '৳০', bonus: '৳১,৫০০', deduction: '৳২,২০০', net: '৳২১,৩০০', paid: true },
  { name: 'শাকিল আহমেদ', department: 'ডেলিভারি', basic: '৳১৮,০০০', overtime: '৳৪,৫০০', bonus: '৳২,০০০', deduction: '৳১,৮০০', net: '৳২২,৭০০', paid: true },
];

const departmentPayroll = [
  { dept: 'অপারেক্সশনস', budget: '৳২৮ লক্ষ', spent: '৳২৪.৫ লক্ষ', progress: 87 },
  { dept: 'ডেলিভারি', budget: '৳২০ লক্ষ', spent: '৳১৮.০ লক্ষ', progress: 90 },
  { dept: 'IT', budget: '৳১০ লক্ষ', spent: '৳৮.৫ লক্ষ', progress: 85 },
  { dept: 'HR', budget: '৳৫ লক্ষ', spent: '৳৪.২ লক্ষ', progress: 84 },
  { dept: 'ফাইন্যান্স', budget: '৳৪ লক্ষ', spent: '৳৩.২ লক্ষ', progress: 80 },
  { dept: 'অন্যান্য', budget: '৳১৮.৫ লক্ষ', spent: '৳১৬.১ লক্ষ', progress: 87 },
];

export default function HRMPayroll() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">পে-রোল</h2>
          <p className="text-sm text-muted-foreground mt-0.5">বেতন প্রক্রিয়াকরণ ও বিতরণ</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download size={14} />
            পে-স্লিপ
          </Button>
          <Button size="sm" className="gap-1.5">
            <Wallet size={14} />
            পে-রোল প্রক্রিয়া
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

      <Tabs defaultValue="salaries">
        <TabsList>
          <TabsTrigger value="salaries">বেতন তালিকা</TabsTrigger>
          <TabsTrigger value="budget">বাজেট বনাম ব্যয়</TabsTrigger>
        </TabsList>

        <TabsContent value="salaries" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">জুলাই ২০২৫ বেতন সারসংক্ষেপ</CardTitle>
                <Input placeholder="কর্মী খুঁজুন..." className="w-48 h-9" />
              </div>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">নাম</TableHead>
                      <TableHead>বিভাগ</TableHead>
                      <TableHead className="hidden md:table-cell">মূল বেতন</TableHead>
                      <TableHead className="hidden lg:table-cell">ওভারটাইম</TableHead>
                      <TableHead className="hidden lg:table-cell">বোনাস</TableHead>
                      <TableHead className="hidden md:table-cell">কর্তন</TableHead>
                      <TableHead>নিট বেতন</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {salaryData.map((s, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">{s.name}</TableCell>
                        <TableCell className="text-sm">{s.department}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-sm">{s.basic}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm text-sky-600 dark:text-sky-400">{s.overtime}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm text-emerald-600 dark:text-emerald-400">{s.bonus}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-sm text-red-500">{s.deduction}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{s.net}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={s.paid ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}>
                            {s.paid ? 'পরিশোধিত' : 'পেন্ডিং'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budget" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">বিভাগভিত্তিক বাজেট বনাম ব্যয়</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {departmentPayroll.map((d) => (
                <div key={d.dept} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{d.dept}</span>
                    <span className="text-muted-foreground">{d.spent} / {d.budget}</span>
                  </div>
                  <Progress value={d.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}