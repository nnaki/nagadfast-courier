'use client';

import { Megaphone, Users, MousePointerClick, Mail, TrendingUp, Clock, Plus, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'সক্রিয় ক্যাম্পেইন', value: '৮', change: '৩টি চলমান', icon: Megaphone, bg: 'from-amber-500 to-amber-600' },
  { label: 'মোট পৌঁছানো', value: '১.২ লক্ষ', change: 'এই মাসে', icon: Users, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় CTR', value: '৩.৮%', change: 'ইন্ডাস্ট্রি: ২.৫%', icon: MousePointerClick, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রূপান্তর', value: '৪৫০', change: '৩.৭৫% রূপান্তর হার', icon: TrendingUp, bg: 'from-violet-500 to-violet-600' },
];

const campaigns = [
  { name: 'ঈদ স্পেশাল অফার', type: 'প্রমোশন', channel: 'SMS + পুশ', audience: '২৫,০০০', sent: '২৫,০০০', opened: '৮,৫০০', clicked: '১,২০০', converted: '৪৫০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', budget: '৳১৫,০০০', roi: '340%' },
  { name: 'নতুন মার্চেন্ট অনবোর্ডিং', type: 'অ্যাকুইজিশন', channel: 'ইমেইল', audience: '৫,০০০', sent: '৪,৮০০', opened: '২,৪০০', clicked: '৬২০', converted: '১৮৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', budget: '৳৮,০০০', roi: '520%' },
  { name: 'ফ্রি ট্রায়াল ক্যাম্পেইন', type: 'অ্যাকুইজিশন', channel: 'ফেসবুক অ্যাড', audience: '৫০,০০০', sent: '৪৮,৫০০', opened: '১২,১২৫', clicked: '২,৪২৫', converted: '৪৮৫', status: 'চলমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', budget: '৳৪৫,০০০', roi: '—' },
  { name: 'বার্ষিক সাবস্ক্রিপশন', type: 'রিটেনশন', channel: 'SMS', audience: '১,২০০', sent: '১,২০০', opened: '৮৪০', clicked: '২১০', converted: '১০৫', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', budget: '৳৩,০০০', roi: '850%' },
  { name: 'রাইডার রেফারেল বোনাস', type: 'রেফারেল', channel: 'ইন-অ্যাপ', audience: '৩,৫০০', sent: '৩,৫০০', opened: '২,৪৫০', clicked: '৭৩৫', converted: '২২০', status: 'চলমান', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', budget: '৳১২,০০০', roi: '—' },
  { name: 'উইন্টার সেল প্রমো', type: 'প্রমোশন', channel: 'SMS + ইমেইল', audience: '১৫,০০০', sent: '—', opened: '—', clicked: '—', converted: '—', status: 'নির্ধারিত', statusColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400', budget: '৳২০,০০০', roi: '—' },
];

const channelPerformance = [
  { channel: 'SMS', sent: '৮১,৫০০', opened: '২৪,৪৫০', ctr: '৩.০%', icon: '📱' },
  { channel: 'ইমেইল', sent: '১০,০০০', opened: '৪,৫০০', ctr: '৪.৫%', icon: '📧' },
  { channel: 'পুশ নোটিফিকেশন', sent: '২৫,০০০', opened: '১২,৫০০', ctr: '৫.০%', icon: '🔔' },
  { channel: 'ফেসবুক অ্যাড', sent: '৪৮,৫০০', opened: '১২,১২৫', ctr: '২.৫%', icon: '📘' },
  { channel: 'ইন-অ্যাপ', sent: '৩,৫০০', opened: '২,৪৫০', ctr: '৭.০%', icon: '📲' },
];

export default function CampaignManager() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">ক্যাম্পেইন ম্যানেজার</h2>
          <p className="text-sm text-muted-foreground mt-0.5">মার্কেটিং ক্যাম্পেইন তৈরি, ট্র্যাকিং ও বিশ্লেষণ</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            নতুন ক্যাম্পেইন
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

      <Tabs defaultValue="campaigns">
        <TabsList>
          <TabsTrigger value="campaigns">ক্যাম্পেইন তালিকা</TabsTrigger>
          <TabsTrigger value="channels">চ্যানেল পারফরম্যান্স</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">ক্যাম্পেইন তালিকা</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">ক্যাম্পেইন</TableHead>
                      <TableHead>ধরন</TableHead>
                      <TableHead className="hidden md:table-cell">চ্যানেল</TableHead>
                      <TableHead className="hidden lg:table-cell">পৌঁছানো</TableHead>
                      <TableHead className="hidden lg:table-cell">ক্লিক</TableHead>
                      <TableHead>রূপান্তর</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                      <TableHead className="hidden md:table-cell">ROI</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campaigns.map((c, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">{c.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">{c.type}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{c.channel}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm">{c.sent}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm">{c.clicked}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{c.converted}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={c.statusColor}>{c.status}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-sm text-emerald-600 dark:text-emerald-400">{c.roi}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="channels" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">চ্যানেলভিত্তিক পারফরম্যান্স</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">চ্যানেল</TableHead>
                    <TableHead>পাঠানো হয়েছে</TableHead>
                    <TableHead>খোলা হয়েছে</TableHead>
                    <TableHead>CTR</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {channelPerformance.map((ch) => (
                    <TableRow key={ch.channel}>
                      <TableCell className="pl-6 font-medium">
                        <div className="flex items-center gap-2">
                          <span>{ch.icon}</span>
                          {ch.channel}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{ch.sent}</TableCell>
                      <TableCell className="font-mono text-sm">{ch.opened}</TableCell>
                      <TableCell className="font-mono text-sm font-medium text-emerald-600 dark:text-emerald-400">{ch.ctr}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}