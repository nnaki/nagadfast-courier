'use client';

import { Users, UserPlus, CalendarCheck, Banknote, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মোট কর্মী', value: '১,৪৫০', change: '৮৫ জন নিয়োগের পাইপলাইনে', icon: Users, bg: 'from-pink-500 to-pink-600' },
  { label: 'নতুন আবেদন', value: '২৩৪', change: 'এই সপ্তাহে', icon: UserPlus, bg: 'from-sky-500 to-sky-600' },
  { label: 'এটেন্ডেন্স', value: '৯৬.২%', change: 'আজকে', icon: CalendarCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পে-রোল (এমটিডি)', value: '৳১.৮ কোটি', change: '২৫ তারিখে পেমেন্ট', icon: Banknote, bg: 'from-amber-500 to-amber-600' },
];

const activities = [
  { action: 'নিয়োগ সম্পন্ন', name: 'মোঃ আরিফ হোসেন', role: 'রাইডার', dept: 'অপারেশনস', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { action: 'ছুটি আবেদন', name: 'ফারহানা আক্তার', role: 'HR ম্যানেজার', dept: 'HR', status: 'অপেক্ষমান', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { action: 'ইন্টারভিউ শিডিউল', name: '৫ জন প্রার্থী', role: 'হাব সুপারভাইজার', dept: 'অপারেশনস', status: 'আগামীকাল', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { action: 'প্রমোশন', name: 'কামরুল ইসলাম', role: 'সিনিয়র অপারেটর → লিড', dept: 'হাব', status: 'অনুমোদিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { action: 'এক্সিট ইন্টারভিউ', name: 'তানভীর আহমেদ', role: 'ফ্রন্টডেভ', dept: 'টেক', status: 'শিডিউল', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
];

export default function HRMDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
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
          <CardTitle className="text-base">সাম্প্রতিক কার্যক্রম</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">কার্যক্রম</TableHead>
                <TableHead>নাম/তথ্য</TableHead>
                <TableHead>ভূমিকা</TableHead>
                <TableHead>বিভাগ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.action}</TableCell>
                  <TableCell>{a.name}</TableCell>
                  <TableCell className="text-muted-foreground">{a.role}</TableCell>
                  <TableCell>{a.dept}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI সহায়তা সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">AI-চালিত রিক্রুটমেন্ট স্ক্রিনিং ও এট্রিশন প্রেডিকশন সক্রিয়।</p>
        </div>
      </div>
    </div>
  );
}