'use client';

import { ShieldAlert, Route, Sparkles, Brain, Activity, Mic } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'সক্রিয় AI মডিউল', value: '১৭', change: 'সব স্বাস্থ্যবান', icon: Sparkles, bg: 'from-purple-500 to-purple-600' },
  { label: 'ফেক অর্ডার ব্লক', value: '১৪২', change: 'আজকে', icon: ShieldAlert, bg: 'from-red-500 to-red-600' },
  { label: 'রুট অপটিমাইজ', value: '৩৪০', change: '২০% সময় সাশ্রয়', icon: Route, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ভয়েস এজেন্ট কল', value: '৮৫০', change: '৯২% সফলতা', icon: Mic, bg: 'from-sky-500 to-sky-600' },
];

const activities = [
  { module: 'ফেক অর্ডার ডিটেকশন', action: 'অর্ডার NF-৯৯৯XX ব্লক', confidence: '৯৮.৫%', time: '২ মিনিট আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { module: 'রুট অপ্টিমাইজেশন', action: 'মিরপুর হাব রুট আপডেট', confidence: '৮৫.২%', time: '১৫ মিনিট আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { module: 'ডিমান্ড ফোরকাস্টিং', action: 'কালকের ভলিউম প্রেডিকশন', confidence: '৯১.৩%', time: '৩০ মিনিট আগে', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { module: 'সেন্টিমেন্ট অ্যানালাইসিস', action: 'কল সেন্টার সেন্টিমেন্ট আপডেট', confidence: '৮৭.৮%', time: '১ ঘণ্টা আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { module: 'বট প্রোটেকশন', action: '৫টি সন্দেহজনক লগইন ব্লক', confidence: '৯৫.১%', time: '২ ঘণ্টা আগে', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function AICommandDashboard() {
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
                <TableHead className="pl-6">মডিউল</TableHead>
                <TableHead>কার্যক্রম</TableHead>
                <TableHead>কনফিডেন্স</TableHead>
                <TableHead>সময়</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.module}</TableCell>
                  <TableCell>{a.action}</TableCell>
                  <TableCell className="font-mono text-sm">{a.confidence}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">সকল ১৭টি AI মডিউল সচল আছে। গড় রেসপন্স টাইম ৪৫ms। মডেল সংস্করণ v3.2 চালু।</p>
        </div>
      </div>
    </div>
  );
}