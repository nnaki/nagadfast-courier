'use client';

import { MessageSquare, Smile, Frown, Meh, TrendingUp, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট বিশ্লেষণ', value: '৫,২৪০', change: 'আজকে', icon: MessageSquare, bg: 'from-sky-500 to-sky-600' },
  { label: 'পজিটিভ', value: '৬৮%', change: '↑ ৩% গত সপ্তাহের চেয়ে', icon: Smile, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'নেগেটিভ', value: '১২%', change: '↓ ২% উন্নতি', icon: Frown, bg: 'from-red-500 to-red-600' },
  { label: 'নিউট্রাল', value: '২০%', change: 'স্থিতিশীল', icon: Meh, bg: 'from-purple-500 to-purple-600' },
];

const channelData = [
  { channel: 'কল সেন্টার', total: 1250, positive: 72, negative: 10, neutral: 18, trend: '↑' },
  { channel: 'চ্যাট সাপোর্ট', total: 980, positive: 65, negative: 15, neutral: 20, trend: '→' },
  { channel: 'অ্যাপ রিভিউ', total: 850, positive: 60, negative: 20, neutral: 20, trend: '↓' },
  { channel: 'সোশ্যাল মিডিয়া', total: 720, positive: 75, negative: 8, neutral: 17, trend: '↑' },
  { channel: 'ফিডব্যাক ফর্ম', total: 640, positive: 70, negative: 12, neutral: 18, trend: '→' },
  { channel: 'ইমেইল', total: 800, positive: 68, negative: 14, neutral: 18, trend: '↑' },
];

const hotTopics = [
  { topic: 'ডেলিভারি বিলম্ব', mentions: 125, sentiment: 'নেগেটিভ', severity: 'উচ্চ' },
  { topic: 'রাইডার আচরণ', mentions: 85, sentiment: 'মিশ্র', severity: 'মাঝারি' },
  { topic: 'প্রাইসিং', mentions: 72, sentiment: 'নেগেটিভ', severity: 'মাঝারি' },
  { topic: 'অ্যাপ পারফরম্যান্স', mentions: 64, sentiment: 'নেগেটিভ', severity: 'নিম্ন' },
  { topic: 'ফ্রি ডেলিভারি অফার', mentions: 210, sentiment: 'পজিটিভ', severity: '—' },
  { topic: 'দ্রুত ডেলিভারি', mentions: 185, sentiment: 'পজিটিভ', severity: '—' },
];

function getSeverityColor(severity: string) {
  if (severity === 'উচ্চ') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (severity === 'মাঝারি') return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
}

export default function SentimentAnalysis() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <MessageSquare className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              সেন্টিমেন্ট অ্যানালাইসিস
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">গ্রাহক মতামত ও অনুভূতি বিশ্লেষণ</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <TrendingUp size={14} /> ট্রেন্ড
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">চ্যানেলভিত্তিক সেন্টিমেন্ট</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[380px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">চ্যানেল</TableHead>
                    <TableHead>মোট</TableHead>
                    <TableHead>পজিটিভ</TableHead>
                    <TableHead>নেগেটিভ</TableHead>
                    <TableHead>নিউট্রাল</TableHead>
                    <TableHead className="pr-6">ট্রেন্ড</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {channelData.map((ch) => (
                    <TableRow key={ch.channel}>
                      <TableCell className="pl-6 font-medium">{ch.channel}</TableCell>
                      <TableCell className="font-mono text-sm">{ch.total}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={ch.positive} className="h-2 w-12 [&>div]:bg-emerald-500" />
                          <span className="text-sm">{ch.positive}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={ch.negative * 3} className="h-2 w-12 [&>div]:bg-red-500" />
                          <span className="text-sm">{ch.negative}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{ch.neutral}%</TableCell>
                      <TableCell className="pr-6 text-lg">{ch.trend}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">হট টপিক ট্র্যাকিং</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[380px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">টপিক</TableHead>
                    <TableHead>উল্লেখ</TableHead>
                    <TableHead>সেন্টিমেন্ট</TableHead>
                    <TableHead className="pr-6">তীব্রতা</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hotTopics.map((t) => (
                    <TableRow key={t.topic}>
                      <TableCell className="pl-6 font-medium">{t.topic}</TableCell>
                      <TableCell className="font-mono text-sm">{t.mentions}</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            t.sentiment === 'পজিটিভ'
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : t.sentiment === 'নেগেটিভ'
                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                          }
                        >
                          {t.sentiment}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6">
                        {t.severity !== '—' && (
                          <Badge variant="secondary" className={getSeverityColor(t.severity)}>
                            {t.severity}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI সেন্টিমেন্ট অ্যানালাইসিস সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">বাংলা NLP মডেল দিয়ে রিয়েল-টাইম বিশ্লেষণ চলছে। 6টি চ্যানেল থেকে ডেটা সংগ্রহ হচ্ছে।</p>
        </div>
      </div>
    </div>
  );
}