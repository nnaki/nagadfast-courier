'use client';

import { ListOrdered, Clock, Users, AlertTriangle, Timer, ArrowRight, PhoneMissed } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'কিউতে অপেক্ষমান', value: '১৮', change: 'এখন', icon: ListOrdered, bg: 'from-orange-500 to-orange-600' },
  { label: 'গড় অপেক্ষা সময়', value: '৩:৪৫ মি.', change: 'লক্ষ্য: ২:০০ মি.', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'দীর্ঘতম অপেক্ষা', value: '১২:৩০ মি.', change: 'সতর্কতা সীমা: ১০ মি.', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'আজ মিসড', value: '২৭', change: 'ড্রপ রেট: ২.১%', icon: PhoneMissed, bg: 'from-purple-500 to-purple-600' },
];

const queueItems = [
  { position: 1, caller: 'হাসিনা বেগম', type: 'অর্ডার ট্র্যাকিং', waitTime: '০:৩০', priority: 'সাধারণ', skill: 'বাংলা' },
  { position: 2, caller: 'কামরুল ইসলাম', type: 'রিটার্ন', waitTime: '১:১৫', priority: 'সাধারণ', skill: 'বাংলা' },
  { position: 3, caller: 'রুবিনা আক্তার', type: 'COD সমস্যা', waitTime: '২:০০', priority: 'উচ্চ', skill: 'বাংলা + ইংরেজি' },
  { position: 4, caller: 'শাকিল আহমেদ', type: 'পেমেন্ট', waitTime: '২:৪৫', priority: 'সাধারণ', skill: 'বাংলা' },
  { position: 5, caller: 'নাসরিন সুলতানা', type: 'অভিযোগ', waitTime: '৩:৩০', priority: 'উচ্চ', skill: 'বাংলা' },
  { position: 6, caller: 'জাহিদ হাসান', type: 'অর্ডার ট্র্যাকিং', waitTime: '৪:১০', priority: 'সাধারণ', skill: 'বাংলা' },
  { position: 7, caller: 'ফারহানা ইসলাম', type: 'প্রাইসিং', waitTime: '৫:২০', priority: 'নিম্ন', skill: 'বাংলা' },
  { position: 8, caller: 'আল-আমিন', type: 'মার্চেন্ট অনবোর্ডিং', waitTime: '৬:৪৫', priority: 'নিম্ন', skill: 'বাংলা + ইংরেজি' },
];

const queueStats = [
  { queue: 'সাধারণ', waiting: 8, avgWait: '৩:০০', sla: '৪:০০', status: 'স্বাভাবিক' },
  { queue: 'রিটার্ন', waiting: 4, avgWait: '৫:৩০', sla: '৬:০০', status: 'স্বাভাবিক' },
  { queue: 'পেমেন্ট', waiting: 3, avgWait: '২:১৫', sla: '৩:০০', status: 'স্বাভাবিক' },
  { queue: 'অভিযোগ', waiting: 2, avgWait: '৮:০০', sla: '৫:০০', status: 'সংকট' },
  { queue: 'মার্চেন্ট', waiting: 1, avgWait: '৬:৪৫', sla: '১০:০০', status: 'স্বাভাবিক' },
];

function getPriorityStyle(priority: string) {
  if (priority === 'উচ্চ') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (priority === 'নিম্ন') return 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
  return 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400';
}

function getQueueStatusStyle(status: string) {
  return status === 'সংকট'
    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
}

export default function CallQueue() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 p-2.5">
            <ListOrdered className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">কল কিউ</h2>
            <p className="text-sm text-muted-foreground">অপেক্ষমান কল মনিটরিং ও প্রায়োরিটি ম্যানেজমেন্ট</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Timer size={14} /> কিউ সেটিংস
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
            <CardTitle className="text-base">অপেক্ষমান কল</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6 w-12">#</TableHead>
                    <TableHead>কলার</TableHead>
                    <TableHead>ধরন</TableHead>
                    <TableHead>অপেক্ষা</TableHead>
                    <TableHead>প্রায়োরিটি</TableHead>
                    <TableHead className="pr-6">অ্যাকশন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {queueItems.map((item) => (
                    <TableRow key={item.position}>
                      <TableCell className="pl-6">
                        <span className="flex size-6 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 text-xs font-bold">
                          {item.position}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium">{item.caller}</TableCell>
                      <TableCell className="text-sm">{item.type}</TableCell>
                      <TableCell className="font-mono text-sm">{item.waitTime}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getPriorityStyle(item.priority)}>{item.priority}</Badge>
                      </TableCell>
                      <TableCell className="pr-6">
                        <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                          <ArrowRight size={12} /> পিক
                        </Button>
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
            <CardTitle className="text-base">কিউ পরিসংখ্যান</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[400px] overflow-y-auto space-y-3">
              {queueStats.map((q) => (
                <div key={q.queue} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="text-sm font-medium">{q.queue}</p>
                    <p className="text-xs text-muted-foreground">অপেক্ষা: {q.waiting} | গড়: {q.avgWait}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className={getQueueStatusStyle(q.status)}>{q.status}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">SLA: {q.sla}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}