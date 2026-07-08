'use client';

import { BarChart3, TrendingUp, PieChart, Activity, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'ডেলিভারি রেট', value: '৯৩.৮%', change: '+১.২% গত মাসের চেয়ে', icon: BarChart3, bg: 'from-blue-500 to-blue-600' },
  { label: 'রেভিনিউ গ্রোথ', value: '২৪%', change: 'MoM', icon: TrendingUp, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'COGS রেশিও', value: '৬২%', change: 'টার্গেট ৬০%', icon: PieChart, bg: 'from-amber-500 to-amber-600' },
  { label: 'সক্রিয় ড্যাশবোর্ড', value: '২৪', change: '৫টি শেয়ার্ড', icon: Activity, bg: 'from-sky-500 to-sky-600' },
];

const activities = [
  { report: 'সেলস মাসিক রিপোর্ট', type: 'অটো-জেনারেটেড', period: 'জুলাই ২০২৫', viewers: '৪৫ জন', status: 'প্রকাশিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { report: 'অপারেশন ডেইলি', type: 'শিডিউলড', period: 'আজ', viewers: '১২ জন', status: 'স্বয়ংক্রিয়', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { report: 'ফাইন্যান্স কোয়ার্টারলি', type: 'ম্যানুয়াল', period: 'Q2 ২০২৫', viewers: '৮ জন', status: 'ড্রাফট', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { report: 'হাব পারফরম্যান্স', type: 'অটো-জেনারেটেড', period: 'সাপ্তাহিক', viewers: '২২ জন', status: 'প্রকাশিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { report: 'AI ইফেক্টিভনেস', type: 'অটো-জেনারেটেড', period: 'মাসিক', viewers: '১৫ জন', status: 'প্রকাশিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function BIDashboard() {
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
                <TableHead className="pl-6">রিপোর্ট</TableHead>
                <TableHead>ধরন</TableHead>
                <TableHead>সময়কাল</TableHead>
                <TableHead>দর্শক</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.report}</TableCell>
                  <TableCell className="text-muted-foreground">{a.type}</TableCell>
                  <TableCell>{a.period}</TableCell>
                  <TableCell>{a.viewers}</TableCell>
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
          <p className="text-purple-100 text-sm mt-0.5">AI-চালিত অটো রিপোর্ট জেনারেশন ও অ্যানোমালি হাইলাইটিং সক্রিয়। ন্যাচারাল ল্যাঙ্গুয়েজ কোয়েরি সাপোর্ট চালু।</p>
        </div>
      </div>
    </div>
  );
}