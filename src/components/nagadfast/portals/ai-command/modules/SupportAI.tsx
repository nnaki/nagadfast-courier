'use client';

import { Headphones, Bot, MessageCircle, Clock, CheckCircle, Users, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'AI সমাধান', value: '২,১৫০', change: 'আজকে অটো-রিপ্লাই', icon: Bot, bg: 'from-purple-500 to-purple-600' },
  { label: 'এসকালেশন', value: '৮.৫%', change: 'হিউম্যান এজেন্টে', icon: Users, bg: 'from-orange-500 to-orange-600' },
  { label: 'গড় রেসপন্স', value: '৩ সেকেন্ড', change: 'AI প্রথম রিপ্লাই', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'সন্তুষ্টি', value: '৮৮%', change: 'গ্রাহক রেটিং', icon: CheckCircle, bg: 'from-emerald-500 to-emerald-600' },
];

const conversations = [
  { id: 'C-৫৫২১', user: 'তানভীর আহমেদ', query: 'আমার অর্ডার NF-৭৮৯৩৪ কখন ডেলিভারি হবে?', response: 'আপনার অর্ডারটি আজ সন্ধ্যা ৬টার মধ্যে ডেলিভারি হবে। রাইডার: কামরুল (০১৭XX-XXXXXX)', satisfaction: 'সন্তুষ্ট', time: '১ মিনিট আগে' },
  { id: 'C-৫৫২০', user: 'নাসরিন সুলতানা', query: 'রিটার্ন প্রসেস কিভাবে করব?', response: 'অ্যাপে অর্ডারে যান → "রিটার্ন" বাটনে ক্লিক করুন। পিকআপ ২৪ ঘণ্টার মধ্যে হবে।', satisfaction: 'সন্তুষ্ট', time: '৫ মিনিট আগে' },
  { id: 'C-৫৫১৯', user: 'রাফি ইসলাম', query: 'পেমেন্ট ফেইল হয়েছে, টাকা কাটা গেছে', response: 'আপনার টাকা ২-৩ কার্যদিবসে ফেরত আসবে। TXN ID: TXN-৯৮৩২ দিয়ে ট্র্যাক করুন।', satisfaction: 'অসন্তুষ্ট', time: '১২ মিনিট আগে' },
  { id: 'C-৫৫১৮', user: 'সামিয়া খাতুন', query: 'বাল্ক অর্ডার ডিসকাউন্ট আছে?', response: 'হ্যাঁ! ১০+ অর্ডারে ১০%, ৫০+ অর্ডারে ১৫% ডিসকাউন্ট। এন্টারপ্রাইজ টিম: ০৯৬XX-XXXXXX', satisfaction: 'সন্তুষ্ট', time: '১৮ মিনিট আগে' },
  { id: 'C-৫৫১৭', user: 'আরিফ হোসেন', query: 'COD এ কত চার্জ?', response: 'COD চার্জ ৳২০/অর্ডার। ডিজিটাল পেমেন্টে ফ্রি ডেলিভারি পাবেন!', satisfaction: 'নিরপেক্ষ', time: '২৫ মিনিট আগে' },
];

const topIntents = [
  { intent: 'অর্ডার ট্র্যাকিং', count: 420, resolved: 95 },
  { intent: 'রিটার্ন/রিফান্ড', count: 280, resolved: 78 },
  { intent: 'পেমেন্ট ইস্যু', count: 215, resolved: 82 },
  { intent: 'প্রাইসিং', count: 180, resolved: 92 },
  { intent: 'অ্যাকাউন্ট সমস্যা', count: 125, resolved: 70 },
];

export default function SupportAI() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Headphones className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              সাপোর্ট AI
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">AI-চালিত স্বয়ংক্রিয় গ্রাহক সেবা</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Input placeholder="টেস্ট কোয়েরি..." className="h-9 w-48 bg-muted/50" />
          <Button size="sm" className="gap-2">
            <MessageCircle size={14} /> টেস্ট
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">সাম্প্রতিক AI কনভারসেশন</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-[400px] overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">আইডি</TableHead>
                    <TableHead>ব্যবহারকারী</TableHead>
                    <TableHead className="max-w-[200px]">কোয়েরি</TableHead>
                    <TableHead className="max-w-[220px]">AI রেসপন্স</TableHead>
                    <TableHead>সন্তুষ্টি</TableHead>
                    <TableHead className="pr-6">সময়</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {conversations.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="pl-6 font-mono text-sm">{c.id}</TableCell>
                      <TableCell className="font-medium">{c.user}</TableCell>
                      <TableCell className="text-sm max-w-[200px] truncate" title={c.query}>{c.query}</TableCell>
                      <TableCell className="text-sm max-w-[220px] truncate" title={c.response}>{c.response}</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            c.satisfaction === 'সন্তুষ্ট'
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : c.satisfaction === 'অসন্তুষ্ট'
                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                          }
                        >
                          {c.satisfaction}
                        </Badge>
                      </TableCell>
                      <TableCell className="pr-6 text-muted-foreground text-xs">{c.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">টপ ইনটেন্ট</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topIntents.map((item) => (
              <div key={item.intent} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.intent}</span>
                  <span className="text-muted-foreground">{item.count}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={item.resolved} className="h-2 flex-1 [&>div]:bg-purple-500" />
                  <span className="text-xs text-muted-foreground">{item.resolved}%</span>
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
          <p className="font-semibold text-sm">AI সাপোর্ট এজেন্ট সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">GPT-4 ভিত্তিক বাংলা চ্যাটবট চালু। 91.5% কোয়েরি স্বয়ংক্রিয়ভাবে সমাধান হচ্ছে। গড় রেসপন্স: 3 সেকেন্ড।</p>
        </div>
      </div>
    </div>
  );
}