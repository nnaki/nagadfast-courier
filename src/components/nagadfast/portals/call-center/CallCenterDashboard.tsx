'use client';

import { Phone, Headphones, Clock, AlertTriangle, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'সক্রিয় কল', value: '২৪', change: '৮ জন এজেন্ট অনলাইন', icon: Phone, bg: 'from-indigo-500 to-indigo-600' },
  { label: 'কল কিউ', value: '৭', change: 'গড় ওয়েট ৪৫ সেকেন্ড', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় কল সময়', value: '৩.২ মিনিট', change: '-১০% উন্নতি', icon: Headphones, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'এসকেলেশন', value: '৩', change: '১টি ক্রিটিক্যাল', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
];

const activities = [
  { caller: '০১৭১২-XXXXXX', agent: 'রুমানা', duration: '৪:২০', issue: 'পার্সেল ট্র্যাকিং', status: 'সমাধান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { caller: '০১৮১৫-XXXXXX', agent: 'কামরুল', duration: '২:১৫', issue: 'রিফান্ড অনুরোধ', status: 'এসকেলেট', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { caller: '০১৯১৮-XXXXXX', agent: 'AI ভয়েস বট', duration: '১:৪৫', issue: 'ডেলিভারি সময় জিজ্ঞাসা', status: 'সমাধান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { caller: '০১৬১৩-XXXXXX', agent: 'ফাতেমা', duration: '৫:১০', issue: 'অর্ডার বাতিল', status: 'প্রক্রিয়াধীন', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { caller: '০১৫১৪-XXXXXX', agent: 'রুমানা', duration: '১:০৫', issue: 'প্রাইসিং জিজ্ঞাসা', status: 'সমাধান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function CallCenterDashboard() {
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
                <TableHead className="pl-6">কলার</TableHead>
                <TableHead>এজেন্ট</TableHead>
                <TableHead>সময়</TableHead>
                <TableHead>সমস্যা</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-mono text-sm">{a.caller}</TableCell>
                  <TableCell>{a.agent}</TableCell>
                  <TableCell className="text-muted-foreground">{a.duration}</TableCell>
                  <TableCell>{a.issue}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">AI ভয়েস বট ৩৫% কল স্বয়ংক্রিয়ভাবে সমাধান করছে। রিয়েল-টাইম সেন্টিমেন্ট মনিটরিং চালু।</p>
        </div>
      </div>
    </div>
  );
}