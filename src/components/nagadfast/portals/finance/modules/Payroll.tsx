'use client';

import { Users, Wallet, CalendarCheck, AlertCircle, Download, UserCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট পে-রোল', value: '৳৮৫.৫ লক্ষ', change: 'জুলাই ২০২৫', icon: Wallet, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'কর্মী সংখ্যা', value: '২৮৫', change: '১২ জন নতুন', icon: Users, bg: 'from-sky-500 to-sky-600' },
  { label: 'প্রসেসড', value: '৯২%', change: '২৬২ জন সম্পন্ন', icon: UserCheck, bg: 'from-violet-500 to-violet-600' },
  { label: 'পেন্ডিং অনুমোদন', value: '২৩', change: '৫টি ত্রুটি', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
];

const payrollData = [
  { name: 'মোঃ আকবর আলী', id: 'EMP-1001', department: 'অপারেশনস', designation: 'অপারেশনস ম্যানেজার', basic: '৳৩৫,০০০', allowance: '৳৮,০০০', deduction: '৳৩,৫০০', netPay: '৳৩৯,৫০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'ফারহানা ইসলাম', id: 'EMP-1002', department: 'HR', designation: 'HR ম্যানেজার', basic: '৳৩২,০০০', allowance: '৳৭,০০০', deduction: '৳৩,২০০', netPay: '৳৩৫,৮০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'তানভীর হাসান', id: 'EMP-1003', department: 'ফাইন্যান্স', designation: 'অ্যাকাউন্ট্যান্ট', basic: '৳২৫,০০০', allowance: '৳৫,৫০০', deduction: '৳২,৫০০', netPay: '৳২৮,০০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'নাসরিন সুলতানা', id: 'EMP-1004', department: 'IT', designation: 'সফটওয়্যার ইঞ্জিনিয়ার', basic: '৳৪৫,০০০', allowance: '৳১০,০০০', deduction: '৳৪,৫০০', netPay: '৳৫০,৫০০', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { name: 'রফিকুল ইসলাম', id: 'EMP-1005', department: 'লজিস্টিক্স', designation: 'হাব ইনচার্জ', basic: '৳২৮,০০০', allowance: '৳৬,০০০', deduction: '৳২,৮০০', netPay: '৳৩১,২০০', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { name: 'সাবরিনা চৌধুরী', id: 'EMP-1006', department: 'মার্কেটিং', designation: 'মার্কেটিং এক্সিকিউটিভ', basic: '৳২২,০০০', allowance: '৳৫,০০০', deduction: '৳২,২০০', netPay: '৳২৪,৮০০', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'মোঃ শফিক', id: 'EMP-1007', department: 'সিকিউরিটি', designation: 'সিকিউরিটি গার্ড', basic: '৳১৫,০০০', allowance: '৳৩,০০০', deduction: '৳১,৫০০', netPay: '৳১৬,৫০০', status: 'ত্রুটি', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
];

const departmentSummary = [
  { dept: 'অপারেশনস', employees: 85, total: '৳২৪.৫ লক্ষ', avg: '৳২৮,৮২৪' },
  { dept: 'রাইডার', employees: 120, total: '৳১৮.০ লক্ষ', avg: '৳১৫,০০০' },
  { dept: 'HR', employees: 15, total: '৪.২ লক্ষ', avg: '৳২৮,০০০' },
  { dept: 'IT', employees: 25, total: '৳৮.৫ লক্ষ', avg: '৳৩৪,০০০' },
  { dept: 'ফাইন্যান্স', employees: 12, total: '৩.২ লক্ষ', avg: '৳২৬,৬৬৭' },
  { dept: 'অন্যান্য', employees: 28, total: '৳৬.১ লক্ষ', avg: '৳২১,৭৮৬' },
];

export default function Payroll() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">পে-রোল ম্যানেজমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">কর্মী বেতন প্রক্রিয়াকরণ ও বিতরণ</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="কর্মী খুঁজুন..." className="w-48 h-9" />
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

      <Tabs defaultValue="salary">
        <TabsList>
          <TabsTrigger value="salary">বেতন তালিকা</TabsTrigger>
          <TabsTrigger value="department">বিভাগভিত্তিক</TabsTrigger>
        </TabsList>

        <TabsContent value="salary" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">জুলাই ২০২৫ বেতন তালিকা</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">নাম</TableHead>
                      <TableHead className="hidden md:table-cell">বিভাগ</TableHead>
                      <TableHead className="hidden lg:table-cell">পদবি</TableHead>
                      <TableHead>মূল বেতন</TableHead>
                      <TableHead className="hidden lg:table-cell">ভাতা</TableHead>
                      <TableHead className="hidden lg:table-cell">কর্তন</TableHead>
                      <TableHead>নিট বেতন</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrollData.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="pl-6 font-medium">{p.name}</TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{p.department}</TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{p.designation}</TableCell>
                        <TableCell className="font-mono text-sm">{p.basic}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm text-emerald-600 dark:text-emerald-400">{p.allowance}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm text-red-500">{p.deduction}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{p.netPay}</TableCell>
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
        </TabsContent>

        <TabsContent value="department" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">বিভাগভিত্তিক পে-রোল সামারি</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">বিভাগ</TableHead>
                    <TableHead>কর্মী</TableHead>
                    <TableHead>মোট বেতন</TableHead>
                    <TableHead>গড় বেতন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departmentSummary.map((d) => (
                    <TableRow key={d.dept}>
                      <TableCell className="pl-6 font-medium">{d.dept}</TableCell>
                      <TableCell className="text-sm">{d.employees} জন</TableCell>
                      <TableCell className="font-mono text-sm font-medium">{d.total}</TableCell>
                      <TableCell className="font-mono text-sm">{d.avg}</TableCell>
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