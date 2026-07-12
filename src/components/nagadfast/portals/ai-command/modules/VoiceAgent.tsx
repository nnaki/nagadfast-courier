'use client';

import { Mic, Phone, PhoneCall, Clock, CheckCircle, XCircle, Headphones, Pause, SkipForward } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'আজকের মোট কল', value: '৮৫০', change: 'বেড়েছে ১২%', icon: PhoneCall, bg: 'from-sky-500 to-sky-600' },
  { label: 'সফলতার হার', value: '৯২%', change: 'AI হ্যান্ডেলড', icon: CheckCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় কল সময়', value: '২.৩ মি.', change: 'গত মাস: ৩.১ মি.', icon: Clock, bg: 'from-orange-500 to-orange-600' },
  { label: 'সন্তুষ্টি স্কোর', value: '৪.৬/৫', change: 'গ্রাহক রেটিং', icon: Headphones, bg: 'from-purple-500 to-purple-600' },
];

const recentCalls = [
  { id: 'V-৩৪২১', caller: 'ফারহানা বেগম', type: 'অর্ডার ট্র্যাকিং', duration: '১:৪৫', sentiment: 'সন্তুষ্ট', result: 'সমাধান', language: 'বাংলা', time: '২ মিনিট আগে' },
  { id: 'V-৩৪২০', caller: 'মাহমুদ হাসান', type: 'রিটার্ন রিকোয়েস্ট', duration: '৩:২২', sentiment: 'অসন্তুষ্ট', result: 'এসকালেশন', language: 'বাংলা', time: '৮ মিনিট আগে' },
  { id: 'V-৩৪১৯', caller: 'রুবিনা আক্তার', type: 'প্রাইসিং জিজ্ঞাসা', duration: '০:৫৫', sentiment: 'নিরপেক্ষ', result: 'সমাধান', language: 'বাংলা', time: '১৫ মিনিট আগে' },
  { id: 'V-৩৪১৮', caller: 'আশরাফুল ইসলাম', type: 'ডেলিভারি সমস্যা', duration: '৪:১০', sentiment: 'হতাশ', result: 'এসকালেশন', language: 'বাংলা', time: '২২ মিনিট আগে' },
  { id: 'V-৩৪১৭', caller: 'সাদিয়া খানম', type: 'নতুন অর্ডার', duration: '১:৩০', sentiment: 'সন্তুষ্ট', result: 'সমাধান', language: 'বাংলা', time: '৩৫ মিনিট আগে' },
  { id: 'V-৩৪১৬', caller: 'রাকিব হাসান', type: 'পেমেন্ট ইস্যু', duration: '২:৫০', sentiment: 'অসন্তুষ্ট', result: 'সমাধান', language: 'বাংলা', time: '৪২ মিনিট আগে' },
];

function getSentimentBadge(sentiment: string) {
  switch (sentiment) {
    case 'সন্তুষ্ট': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'অসন্তুষ্ট': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    case 'হতাশ': return 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300';
    default: return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
  }
}

function getResultBadge(result: string) {
  return result === 'সমাধান'
    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
    : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
}

export default function VoiceAgent() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Mic className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              ভয়েস এজেন্ট
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">বাংলা ভয়েস AI কল হ্যান্ডলিং সিস্টেম</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Phone size={14} /> লাইভ মনিটর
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">সাম্প্রতিক ভয়েস কল</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">কল আইডি</TableHead>
                    <TableHead>কলার</TableHead>
                    <TableHead>ধরন</TableHead>
                    <TableHead>সময়কাল</TableHead>
                    <TableHead>সেন্টিমেন্ট</TableHead>
                    <TableHead>ফলাফল</TableHead>
                    <TableHead className="pr-6">সময়</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentCalls.map((call) => (
                    <TableRow key={call.id}>
                      <TableCell className="pl-6 font-mono text-sm">{call.id}</TableCell>
                      <TableCell className="font-medium">{call.caller}</TableCell>
                      <TableCell className="text-sm">{call.type}</TableCell>
                      <TableCell className="font-mono text-sm">{call.duration}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getSentimentBadge(call.sentiment)}>
                          {call.sentiment}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getResultBadge(call.result)}>
                          {call.result}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-muted-foreground text-xs">{call.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">ভাষা বিতরণ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { lang: 'বাংলা', pct: 78 },
              { lang: 'ইংরেজি', pct: 15 },
              { lang: 'হিন্দি', pct: 5 },
              { lang: 'অন্যান্য', pct: 2 },
            ].map((item) => (
              <div key={item.lang} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.lang}</span>
                  <span className="text-muted-foreground">{item.pct}%</span>
                </div>
                <Progress value={item.pct} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Mic size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI ভয়েস এজেন্ট সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">বাংলা NLP মডেল v2.1 চালু। গড় রেসপন্স লেটেন্সি 300ms। 92% কল স্বয়ংক্রিয়ভাবে সমাধান হচ্ছে।</p>
        </div>
      </div>
    </div>
  );
}