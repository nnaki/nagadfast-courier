'use client';

import { Bot, Mic, BarChart3, Clock, CheckCircle, AlertTriangle, Brain, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'AI হ্যান্ডেলড কল', value: '৩৮৫', change: 'আজকে — ৩০% মোট', icon: Bot, bg: 'from-purple-500 to-purple-600' },
  { label: 'সমাধান হার', value: '৯২%', change: 'এসকালেশন: ৮%', icon: CheckCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় হ্যান্ডল টাইম', value: '১.৮ মি.', change: 'মানুষ: ৪.২ মি.', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'সন্তুষ্টি স্কোর', value: '৪.৫/৫', change: 'AI কল রেটিং', icon: BarChart3, bg: 'from-orange-500 to-orange-600' },
];

const aiInsights = [
  { id: 'AI-৫৫১', intent: 'অর্ডার ট্র্যাকিং', resolved: true, confidence: 98, duration: '০:৪৫', escalation: '—' },
  { id: 'AI-৫৫০', intent: 'পেমেন্ট ফেইল', resolved: false, confidence: 72, duration: '২:৩০', escalation: 'পেমেন্ট কিউ' },
  { id: 'AI-৫৪৯', intent: 'ডেলিভারি সময়', resolved: true, confidence: 95, duration: '০:৩৫', escalation: '—' },
  { id: 'AI-৫৪৮', intent: 'রিটার্ন প্রসেস', resolved: true, confidence: 88, duration: '১:১৫', escalation: '—' },
  { id: 'AI-৫৪৭', intent: 'অভিযোগ — রাইডার', resolved: false, confidence: 65, duration: '৩:০০', escalation: 'সিনিয়র এজেন্ট' },
  { id: 'AI-৫৪৬', intent: 'প্রাইসিং জিজ্ঞাসা', resolved: true, confidence: 97, duration: '০:২৫', escalation: '—' },
  { id: 'AI-৫৪৫', intent: 'নতুন অর্ডার', resolved: true, confidence: 91, duration: '০:৫৫', escalation: '—' },
];

const performanceMetrics = [
  { metric: 'প্রথম রেসপন্স', value: '০.৩ সে.', target: '১ সে.', status: 'ভালো' },
  { metric: 'এসকালেশন রেট', value: '৮%', target: '১০%', status: 'ভালো' },
  { metric: 'সেন্টিমেন্ট ডিটেকশন', value: '৯৩%', target: '৯০%', status: 'ভালো' },
  { metric: 'ল্যাঙ্গুয়েজ রিকগনিশন', value: '৯৬%', target: '৯৫%', status: 'ভালো' },
  { metric: 'এসকালেশন টাইম', value: '৫ সে.', target: '৩ সে.', status: 'মনোযোগ দরকার' },
];

function getMetricStatus(status: string) {
  return status === 'ভালো'
    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
}

export default function AIMonitor() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Bot className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              AI মনিটর
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">AI কল হ্যান্ডলিং পারফরম্যান্স ও এসকালেশন ট্র্যাকিং</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Mic size={14} /> লাইভ শুনুন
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
            <CardTitle className="text-base">সাম্প্রতিক AI কল</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[380px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">আইডি</TableHead>
                    <TableHead>ইনটেন্ট</TableHead>
                    <TableHead>কনফিডেন্স</TableHead>
                    <TableHead>সময়কাল</TableHead>
                    <TableHead>এসকালেশন</TableHead>
                    <TableHead className="pr-6">ফলাফল</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {aiInsights.map((ai) => (
                    <TableRow key={ai.id}>
                      <TableCell className="pl-6 font-mono text-sm">{ai.id}</TableCell>
                      <TableCell className="font-medium">{ai.intent}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={ai.confidence} className="h-2 w-14 [&>div]:bg-purple-500" />
                          <span className="text-sm">{ai.confidence}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{ai.duration}</TableCell>
                      <TableCell className="text-sm">{ai.escalation}</TableCell>
                      <TableCell className="pr-6">
                        <Badge
                          variant="secondary"
                          className={ai.resolved
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}
                        >
                          {ai.resolved ? 'সমাধান' : 'এসকালেট'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap size={16} className="text-purple-500" />
              পারফরম্যান্স মেট্রিক্স
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {performanceMetrics.map((m) => (
              <div key={m.metric} className="flex items-center justify-between p-2.5 rounded-lg border">
                <div>
                  <p className="text-sm font-medium">{m.metric}</p>
                  <p className="text-xs text-muted-foreground">লক্ষ্য: {m.target}</p>
                </div>
                <div className="text-right flex items-center gap-2">
                  <span className="text-sm font-bold">{m.value}</span>
                  <Badge variant="secondary" className={getMetricStatus(m.status)}>{m.status}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI কল সেন্টার মডেল সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">বাংলা ভয়েস AI v2.1 চালু। রিয়েল-টাইম ট্রান্সক্রিপশন ও সেন্টিমেন্ট বিশ্লেষণ চলছে।</p>
        </div>
      </div>
    </div>
  );
}