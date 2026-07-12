'use client';

import { Users, UserPlus, UserCheck, UserX, Search, Download, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট কর্মী', value: '২৮৫', change: '১২ জন নতুন এই মাসে', icon: Users, bg: 'from-pink-500 to-pink-600' },
  { label: 'সক্রিয়', value: '২৬৮', change: '৯৪% উপস্থিতি হার', icon: UserCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ছুটিতে', value: '১২', change: '৫ জন অসুস্থ', icon: UserX, bg: 'from-amber-500 to-amber-600' },
  { label: 'নতুন যোগদান', value: '৫', change: 'এই সপ্তাহে', icon: UserPlus, bg: 'from-sky-500 to-sky-600' },
];

const employees = [
  { name: 'মোঃ আকবর আলী', id: 'EMP-1001', department: 'অপারেশনস', designation: 'অপারেশনস ম্যানেজার', phone: '০১৭১২-৩৪৫৬৭৮', joinDate: '১৫ জানু ২০২৩', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'ফারহানা ইসলাম', id: 'EMP-1002', department: 'HR', designation: 'HR ম্যানেজার', phone: '০১৮১৫-২৩৪৫৬৭', joinDate: '০১ মার্চ ২০২২', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'তানভীর হাসান', id: 'EMP-1003', department: 'ফাইন্যান্স', designation: 'অ্যাকাউন্ট্যান্ট', phone: '০১৬১৮-৪৫৬৭৮৯', joinDate: '১০ জুন ২০২৩', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'নাসরিন সুলতানা', id: 'EMP-1004', department: 'IT', designation: 'সফটওয়্যার ইঞ্জিনিয়ার', phone: '০১৯১২-৫৬৭৮৯০', joinDate: '২০ আগস্ট ২০২৩', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'রফিকুল ইসলাম', id: 'EMP-1005', department: 'লজিস্টিক্স', designation: 'হাব ইনচার্জ', phone: '০১৫১১-৬৭৮৯০১', joinDate: '০৫ ফেব ২০২৪', status: 'ছুটিতে', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'সাবরিনা চৌধুরী', id: 'EMP-1006', department: 'মার্কেটিং', designation: 'মার্কেটিং এক্সিকিউটিভ', phone: '০১৭১৩-৭৮৯০১২', joinDate: '১২ এপ্রি ২০২৪', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'মোঃ শফিক', id: 'EMP-1007', department: 'সিকিউরিটি', designation: 'সিকিউরিটি গার্ড', phone: '০১৮১৪-৮৯০১২৩', joinDate: '০১ জানু ২০২৪', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'শাকিল আহমেদ', id: 'EMP-1008', department: 'ডেলিভারি', designation: 'সিনিয়র রাইডার', phone: '০১৬১৫-৯০১২৩৪', joinDate: '২৫ মে ২০২৪', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { name: 'তাসনিম আক্তার', id: 'EMP-1009', department: 'কাস্টমার সার্ভিস', designation: 'সিএস এজেন্ট', phone: '০১৫১২-০১২৩৪৫', joinDate: '১০ জুন ২০২৫', status: 'অভিজ্ঞতা', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
];

export default function EmployeeList() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">কর্মী তালিকা</h2>
          <p className="text-sm text-muted-foreground mt-0.5">সকল কর্মীর তথ্য ও পরিসংখ্যান</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="কর্মী খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download size={14} />
            এক্সপোর্ট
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

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">কর্মী তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">নাম</TableHead>
                  <TableHead className="hidden md:table-cell">ID</TableHead>
                  <TableHead>বিভাগ</TableHead>
                  <TableHead className="hidden lg:table-cell">পদবি</TableHead>
                  <TableHead className="hidden md:table-cell">ফোন</TableHead>
                  <TableHead className="hidden lg:table-cell">যোগদান</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((emp) => (
                  <TableRow key={emp.id}>
                    <TableCell className="pl-6 font-medium">{emp.name}</TableCell>
                    <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{emp.id}</TableCell>
                    <TableCell className="text-sm">{emp.department}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{emp.designation}</TableCell>
                    <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{emp.phone}</TableCell>
                    <TableCell className="hidden lg:table-cell text-xs text-muted-foreground">{emp.joinDate}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={emp.statusColor}>{emp.status}</Badge>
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