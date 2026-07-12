'use client';

import { Workflow, Play, Pause, Settings, Clock, CheckCircle, AlertCircle, Plus, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'সক্রিয় ওয়ার্কফ্লো', value: '১৮', change: 'চলমান', icon: Workflow, bg: 'from-purple-500 to-purple-600' },
  { label: 'আজকে এক্সিকিউট', value: '১২,৪০০', change: 'টোটাল টাস্ক', icon: Play, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ব্যর্থ হার', value: '০.৮%', change: 'গত ২৪ ঘণ্টা', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
  { label: 'গড় সময়', value: '১.২ সে.', change: 'প্রতি টাস্কে', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const workflows = [
  { id: 'WF-০০১', name: 'অর্ডার অটো-অ্যাসাইন', trigger: 'নতুন অর্ডার', steps: 5, lastRun: '২ মিনিট আগে', success: 99.5, status: 'চলমান' },
  { id: 'WF-০০২', name: 'ফ্রড অটো-ব্লক', trigger: 'হাই রিস্ক ডিটেক্ট', steps: 3, lastRun: '৫ মিনিট আগে', success: 98.2, status: 'চলমান' },
  { id: 'WF-০০৩', name: 'রাইডার পেমেন্ট সেটেলমেন্ট', trigger: 'দৈনিক ক্রন', steps: 8, lastRun: '১ ঘণ্টা আগে', success: 97.8, status: 'চলমান' },
  { id: 'WF-০০৪', name: 'SMS নোটিফিকেশন', trigger: 'অর্ডার স্ট্যাটাস পরিবর্তন', steps: 2, lastRun: '৩ মিনিট আগে', success: 99.9, status: 'চলমান' },
  { id: 'WF-০০৫', name: 'ইনভেন্টরি সিঙ্ক', trigger: 'প্রতি ৩০ মিনিট', steps: 4, lastRun: '২৮ মিনিট আগে', success: 95.0, status: 'বিরতি' },
  { id: 'WF-০০৬', name: 'গ্রাহক ফিডব্যাক রিপোর্ট', trigger: 'প্রতিদিন রাত ১২টা', steps: 6, lastRun: '১০ ঘণ্টা আগে', success: 99.0, status: 'চলমান' },
  { id: 'WF-০০৭', name: 'রিটার্ন অটো-প্রসেসিং', trigger: 'রিটার্ন রিকোয়েস্ট', steps: 7, lastRun: '১৫ মিনিট আগে', success: 96.5, status: 'চলমান' },
];

function getStatusStyle(status: string) {
  return status === 'চলমান'
    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
}

export default function WorkflowStudio() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Workflow className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              ওয়ার্কফ্লো স্টুডিও
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">অটোমেশন ওয়ার্কফ্লো তৈরি, পরিচালনা ও মনিটরিং</p>
          </div>
        </div>
        <Button size="sm" className="gap-2 bg-purple-600 hover:bg-purple-700 text-white">
          <Plus size={14} /> নতুন ওয়ার্কফ্লো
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
          <CardTitle className="text-base">সকল ওয়ার্কফ্লো</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[440px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">আইডি</TableHead>
                  <TableHead>নাম</TableHead>
                  <TableHead>ট্রিগার</TableHead>
                  <TableHead>স্টেপ</TableHead>
                  <TableHead>সাফল্য হার</TableHead>
                  <TableHead>শেষ রান</TableHead>
                  <TableHead className="pr-6">স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workflows.map((wf) => (
                  <TableRow key={wf.id}>
                    <TableCell className="pl-6 font-mono text-sm">{wf.id}</TableCell>
                    <TableCell className="font-medium">{wf.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{wf.trigger}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: wf.steps }).map((_, i) => (
                          <div key={i} className="size-2 rounded-full bg-purple-500" />
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={wf.success} className="h-2 w-14 [&>div]:bg-emerald-500" />
                        <span className="text-sm font-medium">{wf.success}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">{wf.lastRun}</TableCell>
                    <TableCell className="pr-6">
                      <Badge variant="secondary" className={getStatusStyle(wf.status)}>
                        {wf.status === 'চলমান' ? <Play size={10} className="mr-1" /> : <Pause size={10} className="mr-1" />}
                        {wf.status}
                      </Badge>
                    </TableCell>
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
          <p className="font-semibold text-sm">AI ওয়ার্কফ্লো ইঞ্জিন সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">ভিজ্যুয়াল ওয়ার্কফ্লো এডিটর, কন্ডিশনাল লজিক, এবং AI-পাওয়ার্ড ডিসিশন নোড সাপোর্ট করে।</p>
        </div>
      </div>
    </div>
  );
}