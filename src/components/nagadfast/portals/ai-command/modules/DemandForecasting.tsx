'use client';

import { TrendingUp, BarChart3, Calendar, Target, ArrowUpRight, ArrowDownRight, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'আগামীকালের পূর্বাভাস', value: '১২,৫০০', change: '↑ ১৮% আজকের চেয়ে', icon: BarChart3, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সাপ্তাহিক ভলিউম', value: '৭৫,০০০', change: '↑ ৫% গত সপ্তাহের চেয়ে', icon: TrendingUp, bg: 'from-sky-500 to-sky-600' },
  { label: 'ফোরকাস্ট নির্ভুলতা', value: '৯১.৩%', change: 'MAPE স্কোর', icon: Target, bg: 'from-purple-500 to-purple-600' },
  { label: 'পিক আওয়ার', value: 'দুপুর ১২-২', change: 'সাধারণ প্যাটার্ন', icon: Calendar, bg: 'from-orange-500 to-orange-600' },
];

const zoneForecasts = [
  { zone: 'ঢাকা উত্তর', today: 2850, tomorrow: 3200, change: 12.3, confidence: 94, peak: 'দুপুর ১২-১' },
  { zone: 'ঢাকা দক্ষিণ', today: 2100, tomorrow: 2350, change: 11.9, confidence: 92, peak: 'দুপুর ১-৩' },
  { zone: 'চট্টগ্রাম', today: 1500, tomorrow: 1750, change: 16.7, confidence: 88, peak: 'সকাল ১০-১২' },
  { zone: 'সিলেট', today: 850, tomorrow: 920, change: 8.2, confidence: 90, peak: 'বিকাল ৩-৫' },
  { zone: 'রাজশাহী', today: 720, tomorrow: 780, change: 8.3, confidence: 87, peak: 'সকাল ১১-১' },
  { zone: 'খুলনা', today: 650, tomorrow: 610, change: -6.2, confidence: 85, peak: 'দুপুর ১২-২' },
];

export default function DemandForecasting() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <BarChart3 className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              ডিমান্ড ফোরকাস্টিং
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">অঞ্চলভিত্তিক ডেলিভারি চাহিদা পূর্বাভাস</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Calendar size={14} /> বিস্তারিত রিপোর্ট
        </Button>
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
          <CardTitle className="text-base">অঞ্চলভিত্তিক পূর্বাভাস</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">অঞ্চল</TableHead>
                  <TableHead className="text-right">আজকে</TableHead>
                  <TableHead className="text-right">আগামীকাল</TableHead>
                  <TableHead>পরিবর্তন</TableHead>
                  <TableHead>কনফিডেন্স</TableHead>
                  <TableHead className="pr-6">পিক সময়</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {zoneForecasts.map((zone) => (
                  <TableRow key={zone.zone}>
                    <TableCell className="pl-6 font-medium">{zone.zone}</TableCell>
                    <TableCell className="text-right font-mono">{zone.today.toLocaleString('bn-BD')}</TableCell>
                    <TableCell className="text-right font-mono font-semibold">{zone.tomorrow.toLocaleString('bn-BD')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {zone.change >= 0 ? (
                          <ArrowUpRight size={14} className="text-emerald-500" />
                        ) : (
                          <ArrowDownRight size={14} className="text-red-500" />
                        )}
                        <span className={`text-sm font-medium ${zone.change >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                          {Math.abs(zone.change)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={zone.confidence} className="h-2 w-14 [&>div]:bg-purple-500" />
                        <span className="text-sm font-medium">{zone.confidence}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="pr-6 text-sm text-muted-foreground">{zone.peak}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI ডিমান্ড ফোরকাস্টিং সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">LSTM মডেল v2.0 ব্যবহার করা হচ্ছে। 7 দিনের পূর্বাভাস সটিকতা 91%। আবহাওয়া ও ছুটির ডেটা সমন্বিত।</p>
        </div>
      </div>
    </div>
  );
}