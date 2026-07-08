'use client';

import { Shield, AlertTriangle, Key, FileSearch, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'সিকিউরিটি স্কোর', value: '৯৪/১০০', change: 'সবুজ জোন', icon: Shield, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সক্রিয় ইনসিডেন্ট', value: '২', change: '১টি তদন্তাধীন', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'API কী সক্রিয়', value: '১৮৫', change: '৫টি এক্সপায়ারিং', icon: Key, bg: 'from-amber-500 to-amber-600' },
  { label: 'অডিট লগ (আজ)', value: '১২,৪৫০', change: '৩টি সন্দেহজনক', icon: FileSearch, bg: 'from-sky-500 to-sky-600' },
];

const activities = [
  { event: 'সন্দেহজনক লগইন', detail: 'IP ১৯২.১৬৮.x.x থেকে ৫ বার ব্যর্থ', severity: 'উচ্চ', time: '৫ মিনিট আগে', status: 'তদন্তাধীন', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { event: 'API রেট লিমিট', detail: 'মার্চেন্ট API কী রেট লিমিট অতিক্রম', severity: 'মধ্যম', time: '৩০ মিনিট আগে', status: 'ব্লক', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { event: 'KYC অনুমোদন', detail: '২৫টি নতুন মার্চেন্ট KYC যাচাই', severity: 'নিম্ন', time: '১ ঘণ্টা আগে', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { event: 'রোল আপডেট', detail: 'সুপার-অ্যাডমিন রোল পরিবর্তন', severity: 'মধ্যম', time: '৩ ঘণ্টা আগে', status: 'অডিটেড', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { event: 'ফায়ারওয়াল আপডেট', detail: 'নতুন রুল যোগ করা হয়েছে', severity: 'নিম্ন', time: '৫ ঘণ্টা আগে', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function SecurityDashboard() {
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
                <TableHead className="pl-6">ইভেন্ট</TableHead>
                <TableHead>বিস্তারিত</TableHead>
                <TableHead>গুরুত্ব</TableHead>
                <TableHead>সময়</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.event}</TableCell>
                  <TableCell className="max-w-[250px] truncate">{a.detail}</TableCell>
                  <TableCell>
                    <Badge variant={a.severity === 'উচ্চ' ? 'destructive' : 'secondary'}>{a.severity}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{a.time}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">AI-চালিত থ্রেট ডিটেকশন ও অ্যানোমালি ডিটেকশন সক্রিয়। রিয়েল-টাইম বিহেভিয়ার অ্যানালাইসিস চালু।</p>
        </div>
      </div>
    </div>
  );
}