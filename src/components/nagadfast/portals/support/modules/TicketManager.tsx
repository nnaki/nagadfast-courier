'use client';

import { Ticket, Clock, CheckCircle, AlertCircle, MessageSquare, Filter, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'খোলা টিকেট', value: '২৪৫', change: '৮৫টি আজকে তৈরি', icon: Ticket, bg: 'from-orange-500 to-orange-600' },
  { label: 'সমাধান আজ', value: '৩১২', change: '↑ ১৫% গতকালের চেয়ে', icon: CheckCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় রেসপন্স', value: '২.৫ ঘণ্টা', change: 'SLA: ৪ ঘণ্টা', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'এসকালেটেড', value: '১৮', change: '৩টি জরুরি', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
];

const tickets = [
  { id: 'TK-৪৫২১', subject: 'ডেলিভারি ৩ দিন ধরে পেন্ডিং', customer: 'রাহাত হোসেন', priority: 'উচ্চ', category: 'ডেলিভারি', status: 'খোলা', age: '২ ঘণ্টা', assignee: 'ফারিহা' },
  { id: 'TK-৪৫২০', subject: 'পেমেন্ট ডাবল চার্জ হয়েছে', customer: 'সামিয়া খাতুন', priority: 'উচ্চ', category: 'পেমেন্ট', status: 'চলমান', age: '৫ ঘণ্টা', assignee: 'আরিফ' },
  { id: 'TK-৪৫১৯', subject: 'রাইডার খারাপ আচরণ করেছে', customer: 'মাহমুদ হাসান', priority: 'জরুরি', category: 'অভিযোগ', status: 'এসকালেটেড', age: '১ ঘণ্টা', assignee: 'তানভীর' },
  { id: 'TK-৪৫১৮', subject: 'ভুল পণ্য ডেলিভারি হয়েছে', customer: 'নুসরাত জাহান', priority: 'মাঝারি', category: 'রিটার্ন', status: 'চলমান', age: '১ দিন', assignee: 'সাদিয়া' },
  { id: 'TK-৪৫১৭', subject: 'মার্চেন্ট অ্যাকাউন্ট ভেরিফিকেশন', customer: 'ফুড কোর্ট এক্সপ্রেস', priority: 'নিম্ন', category: 'অ্যাকাউন্ট', status: 'খোলা', age: '৩ ঘণ্টা', assignee: 'কামরুল' },
  { id: 'TK-৪৫১৬', subject: 'COD অ্যামাউন্ট মিলছে না', customer: 'আশরাফুল ইসলাম', priority: 'মাঝারি', category: 'পেমেন্ট', status: 'সমাধান', age: '২ দিন', assignee: 'ফারিহা' },
  { id: 'TK-৪৫১৫', subject: 'বাল্ক অর্ডার ডিসকাউন্ট প্রয়োগ', customer: 'গ্রিন মার্ট', priority: 'নিম্ন', category: 'প্রাইসিং', status: 'সমাধান', age: '৩ দিন', assignee: 'আরিফ' },
];

function getPriorityStyle(priority: string) {
  if (priority === 'জরুরি') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (priority === 'উচ্চ') return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
  if (priority === 'মাঝারি') return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
}

function getStatusStyle(status: string) {
  switch (status) {
    case 'খোলা': return 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400';
    case 'চলমান': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'এসকালেটেড': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
    case 'সমাধান': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    default: return '';
  }
}

export default function TicketManager() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 p-2.5">
            <Ticket className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">টিকেট ম্যানেজার</h2>
            <p className="text-sm text-muted-foreground">সাপোর্ট টিকেট তৈরি, ট্র্যাকিং ও সমাধান</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter size={14} /> ফিল্টার
          </Button>
          <Button size="sm" className="gap-2 bg-orange-600 hover:bg-orange-700 text-white">
            <Plus size={14} /> নতুন টিকেট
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

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সাম্প্রতিক টিকেট</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[460px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">আইডি</TableHead>
                  <TableHead className="max-w-[200px]">বিষয়</TableHead>
                  <TableHead>গ্রাহক</TableHead>
                  <TableHead>প্রায়োরিটি</TableHead>
                  <TableHead>ক্যাটাগরি</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead>বয়স</TableHead>
                  <TableHead>অ্যাসাইনি</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="pl-6 font-mono text-sm">{t.id}</TableCell>
                    <TableCell className="font-medium max-w-[200px] truncate" title={t.subject}>{t.subject}</TableCell>
                    <TableCell className="text-sm">{t.customer}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getPriorityStyle(t.priority)}>{t.priority}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{t.category}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusStyle(t.status)}>{t.status}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{t.age}</TableCell>
                    <TableCell className="text-sm">{t.assignee}</TableCell>
                    <TableCell className="pr-6">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">দেখুন</Button>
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