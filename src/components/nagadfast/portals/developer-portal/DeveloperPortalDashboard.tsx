'use client';

import { Code2, Key, Webhook, ScrollText, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'API কল (আজ)', value: '২.৪M', change: '৯৯.৯% আপটাইম', icon: Code2, bg: 'from-slate-500 to-slate-600' },
  { label: 'সক্রিয় API কী', value: '৪৫০', change: '১২টি নতুন এই মাসে', icon: Key, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ওয়েবহুক সক্রিয়', value: '১২০', change: '৩টি ব্যর্থ গত ২৪ ঘণ্টায়', icon: Webhook, bg: 'from-sky-500 to-sky-600' },
  { label: 'এরর রেট', value: '০.০৩%', change: 'স্বাভাবিক পরিসরে', icon: ScrollText, bg: 'from-amber-500 to-amber-600' },
];

const activities = [
  { endpoint: 'POST /v2/orders', status_code: '২০০', latency: '১২০ms', source: 'রহিম ইলেকট্রনিক্স', time: '১ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { endpoint: 'GET /v2/tracking', status_code: '২০০', latency: '৪৫ms', source: 'ফাতেমা ফ্যাশন', time: '২ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { endpoint: 'POST /v2/webhook', status_code: '৫০০', latency: '২০০০ms', source: 'স্যান্ডবক্স টেস্ট', time: '৫ মিনিট আগে', status: 'ত্রুটি', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { endpoint: 'POST /v2/bulk-order', status_code: '২০৭', latency: '৩৫০ms', source: 'টেক শপ বিডি', time: '১০ মিনিট আগে', status: 'প্রক্রিয়াধীন', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { endpoint: 'GET /v2/rate', status_code: '২০০', latency: '৩৫ms', source: 'ওয়েবসাইট', time: '১৫ মিনিট আগে', status: 'সফল', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function DeveloperPortalDashboard() {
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
                <TableHead className="pl-6">এন্ডপয়েন্ট</TableHead>
                <TableHead>স্ট্যাটাস কোড</TableHead>
                <TableHead>লেটেন্সি</TableHead>
                <TableHead>উৎস</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-mono text-sm">{a.endpoint}</TableCell>
                  <TableCell>
                    <Badge variant={a.status_code === '২০০' || a.status_code === '২০৭' ? 'secondary' : 'destructive'}>
                      {a.status_code}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{a.latency}</TableCell>
                  <TableCell className="text-muted-foreground">{a.source}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">AI-চালিত API ডকুমেন্টেশন জেনারেশন ও স্বয়ংক্রিয় SDK আপডেট সক্রিয়।</p>
        </div>
      </div>
    </div>
  );
}