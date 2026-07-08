'use client';

import { Ticket, MessageCircle, Clock, TrendingUp, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'ওপেন টিকেট', value: '৪৮', change: '১২টি আজকের', icon: Ticket, bg: 'from-teal-500 to-teal-600' },
  { label: 'গড় রেজোলিউশন', value: '২.৪ ঘণ্টা', change: '-১৮% উন্নতি', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সন্তুষ্টি স্কোর', value: '৪.৫/৫', change: '+০.৩ গত মাসের চেয়ে', icon: TrendingUp, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সক্রিয় চ্যাট', value: '১৫', change: '৫ জন এজেন্ট', icon: MessageCircle, bg: 'from-sky-500 to-sky-600' },
];

const activities = [
  { ticket: 'TK-২৪৫১', user: 'রহিম ইলেকট্রনিক্স', issue: 'পার্সেল ক্ষতিগ্রস্ত', priority: 'উচ্চ', status: 'প্রক্রিয়াধীন', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { ticket: 'TK-২৪৫০', user: 'ফাতেমা আক্তার', issue: 'ডেলিভারি বিলম্ব', priority: 'মধ্যম', status: 'এজেন্ট অ্যাসাইন', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { ticket: 'TK-২৪৪৯', user: 'টেক শপ বিডি', issue: 'বিলিং ত্রুটি', priority: 'নিম্ন', status: 'সমাধান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { ticket: 'TK-২৪৪৮', user: 'অনলাইন কাস্টমার', issue: 'অ্যাকাউন্ট সমস্যা', priority: 'নিম্ন', status: 'সমাধান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { ticket: 'TK-২৪৪৭', user: 'হোম ডেকোর', issue: 'রিটার্ন প্রসেসিং', priority: 'মধ্যম', status: 'পর্যালোচনা', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
];

export default function SupportDashboard() {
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
                <TableHead className="pl-6">টিকেট</TableHead>
                <TableHead>ব্যবহারকারী</TableHead>
                <TableHead>সমস্যা</TableHead>
                <TableHead>অগ্রাধিকার</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a) => (
                <TableRow key={a.ticket}>
                  <TableCell className="pl-6 font-mono text-sm">{a.ticket}</TableCell>
                  <TableCell>{a.user}</TableCell>
                  <TableCell>{a.issue}</TableCell>
                  <TableCell>
                    <Badge variant={a.priority === 'উচ্চ' ? 'destructive' : 'secondary'}>{a.priority}</Badge>
                  </TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">AI অটো-রেসপন্স ৬০% টিকেট স্বয়ংক্রিয়ভাবে সমাধান করছে। ইন্টেলিজেন্ট টিকেট রাউটিং চালু।</p>
        </div>
      </div>
    </div>
  );
}