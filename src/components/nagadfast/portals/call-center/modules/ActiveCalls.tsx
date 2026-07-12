'use client';

import { Phone, PhoneCall, PhoneOff, Clock, User, Headphones, Pause, SkipForward } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'সক্রিয় কল', value: '৪২', change: 'এখন চলছে', icon: PhoneCall, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'মোট কল আজ', value: '১,২৮০', change: '↑ ১০% গতকালের চেয়ে', icon: Phone, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় হোল্ড টাইম', value: '৪৫ সে.', change: 'লক্ষ্য: ৩০ সে.', icon: Clock, bg: 'from-orange-500 to-orange-600' },
  { label: 'ড্রপ রেট', value: '২.১%', change: '↓ ০.৫% উন্নতি', icon: PhoneOff, bg: 'from-red-500 to-red-600' },
];

const activeCalls = [
  { id: 'C-১০৪২', agent: 'ফারিহা আক্তার', caller: 'রাহাত হোসেন', type: 'অর্ডার ট্র্যাকিং', duration: '৩:২৫', queue: 'সাধারণ', status: 'সক্রিয়', skill: 'বাংলা' },
  { id: 'C-১০৪১', agent: 'সাদিয়া ইসলাম', caller: 'মাহমুদ হাসান', type: 'রিটার্ন রিকোয়েস্ট', duration: '৫:১২', queue: 'রিটার্ন', status: 'সক্রিয়', skill: 'বাংলা + ইংরেজি' },
  { id: 'C-১০৪০', agent: 'আরিফ রহমান', caller: 'নুসরাত জাহান', type: 'পেমেন্ট সমস্যা', duration: '২:৪৫', queue: 'পেমেন্ট', status: 'হোল্ড', skill: 'বাংলা' },
  { id: 'C-১০৩৯', agent: 'তানভীর ইসলাম', caller: 'সামিয়া খাতুন', type: 'মার্চেন্ট অনবোর্ডিং', duration: '৮:৩০', queue: 'মার্চেন্ট', status: 'সক্রিয়', skill: 'বাংলা + ইংরেজি' },
  { id: 'C-১০৩৮', agent: 'রুবিনা আক্তার', caller: 'আশরাফুল ইসলাম', type: 'ডেলিভারি অভিযোগ', duration: '১:১৫', queue: 'অভিযোগ', status: 'সক্রিয়', skill: 'বাংলা' },
  { id: 'C-১০৩৭', agent: 'কামরুল হাসান', caller: 'রাকিব হোসেন', type: 'প্রাইসিং জিজ্ঞাসা', duration: '০:৫৫', queue: 'সাধারণ', status: 'ওয়ার্প', skill: 'বাংলা' },
  { id: 'C-১০৩৬', agent: 'জাহিদ আহমেদ', caller: 'ফারহানা বেগম', type: 'COD সমস্যা', duration: '৪:০০', queue: 'পেমেন্ট', status: 'সক্রিয়', skill: 'বাংলা' },
];

function getStatusStyle(status: string) {
  switch (status) {
    case 'সক্রিয়': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'হোল্ড': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'ওয়ার্প': return 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400';
    default: return 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
  }
}

export default function ActiveCalls() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-2.5">
            <PhoneCall className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">সক্রিয় কল</h2>
            <p className="text-sm text-muted-foreground">রিয়েল-টাইম কল মনিটরিং ও ম্যানেজমেন্ট</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Headphones size={14} /> লাইভ বোর্ড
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
          <CardTitle className="text-base">লাইভ কল তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[440px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">কল আইডি</TableHead>
                  <TableHead>এজেন্ট</TableHead>
                  <TableHead>কলার</TableHead>
                  <TableHead>ধরন</TableHead>
                  <TableHead>সময়কাল</TableHead>
                  <TableHead>কিউ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeCalls.map((call) => (
                  <TableRow key={call.id}>
                    <TableCell className="pl-6 font-mono text-sm">{call.id}</TableCell>
                    <TableCell className="font-medium">{call.agent}</TableCell>
                    <TableCell>{call.caller}</TableCell>
                    <TableCell className="text-sm">{call.type}</TableCell>
                    <TableCell className="font-mono text-sm">{call.duration}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">{call.queue}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusStyle(call.status)}>{call.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Pause size={14} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <SkipForward size={14} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}