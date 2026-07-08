'use client';

import { Target, Store, User, Megaphone, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মোট মার্চেন্ট', value: '২,৮৪৫', change: '৪২টি নতুন এই মাসে', icon: Store, bg: 'from-amber-500 to-amber-600' },
  { label: 'সক্রিয় লিড', value: '৩৮০', change: '৫২টি হট লিড', icon: Target, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'কাস্টমার NPS', value: '৭২', change: '+৫ গত ত্রৈমাসিকের চেয়ে', icon: User, bg: 'from-sky-500 to-sky-600' },
  { label: 'চলমান ক্যাম্পেইন', value: '১২', change: '৩টি AI পার্সোনালাইজড', icon: Megaphone, bg: 'from-teal-500 to-teal-600' },
];

const activities = [
  { action: 'লিড কনভার্ট', name: 'শাহ ইলেকট্রনিক্স', source: 'ওয়েবসাইট', value: 'প্রো প্ল্যান', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { action: 'ফলো-আপ', name: 'আহমেদ ট্রেডিং', source: 'রেফারেল', value: 'এন্টারপ্রাইজ', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { action: 'ক্যাম্পেইন', name: 'ঈদ সেল প্রমো', source: 'SMS + ইমেইল', value: '১২,৪৫০ রিসিপিয়েন্ট', status: 'চলমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { action: 'সেন্টিমেন্ট অ্যালার্ট', name: 'টেক শপ বিডি', source: 'সাপোর্ট চ্যাট', value: 'নেগেটিভ', status: 'সতর্ক', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { action: 'আপসেল', name: 'ফাতেমা ফ্যাশন', source: 'AI সুপারিশ', value: 'এন্টারপ্রাইজ', status: 'প্রসেসিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
];

export default function CRMDashboard() {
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
                <TableHead>নাম</TableHead>
                <TableHead>উৎস</TableHead>
                <TableHead>বিস্তারিত</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.action}</TableCell>
                  <TableCell>{a.name}</TableCell>
                  <TableCell className="text-muted-foreground">{a.source}</TableCell>
                  <TableCell>{a.value}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">AI চার্টবট, সেন্টিমেন্ট অ্যানালাইসিস ও পার্সোনালাইজড ক্যাম্পেইন জেনারেশন সক্রিয়।</p>
        </div>
      </div>
    </div>
  );
}