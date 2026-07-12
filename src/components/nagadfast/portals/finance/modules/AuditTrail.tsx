'use client';

import { FileSearch, ShieldCheck, AlertTriangle, Eye, User, Clock, Download, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট অডিট লগ', value: '২,৪৫৮', change: 'শেষ ৩০ দিনে', icon: FileSearch, bg: 'from-sky-500 to-sky-600' },
  { label: 'সমালোচনামূলক ইভেন্ট', value: '১২', change: '৩টি আজ', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'অনুমোদিত পরিবর্তন', value: '৯৮.৫%', change: '২.৪ ট্রিগার হয়েছে', icon: ShieldCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পেন্ডিং রিভিউ', value: '৮', change: 'অডিটর: মোস্তফা করিম', icon: Eye, bg: 'from-amber-500 to-amber-600' },
];

const auditLogs = [
  { timestamp: '১৫ জুলাই ২০২৫, ১৪:৩২', user: 'ফারহানা ইসলাম', role: 'ফাইন্যান্স ম্যানেজার', action: 'সেটেলমেন্ট অনুমোদন', entity: 'রহিম ইলেকট্রনিক্স', amount: '৳২,৪০,১০০', risk: 'নিম্ন', riskColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', ip: '192.168.1.42' },
  { timestamp: '১৫ জুলাই ২০২৫, ১৩:১৫', user: 'তানভীর হাসান', role: 'অ্যাকাউন্ট্যান্ট', action: 'জার্নাল এন্ট্রি', entity: 'JV-2025-0715', amount: '৳১,২০,০০০', risk: 'মাঝারি', riskColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', ip: '192.168.1.58' },
  { timestamp: '১৫ জুলাই ২০২৫, ১২:৪৫', user: 'সিস্টেম', role: 'অটো', action: 'COD ভেরিফিকেশন', entity: 'মিরপুর হাব', amount: '৳৮,৫০,০০০', risk: 'নিম্ন', riskColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', ip: '—' },
  { timestamp: '১৫ জুলাই ২০২৫, ১১:৩০', user: 'মোস্তফা করিম', role: 'অডিটর', action: 'অডিট রিভিউ', entity: 'জুন মাস ফাইন্যান্স', amount: '—', risk: 'নিম্ন', riskColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', ip: '192.168.1.12' },
  { timestamp: '১৪ জুলাই ২০২৫, ১৬:২০', user: 'ফারহানা ইসলাম', role: 'ফাইন্যান্স ম্যানেজার', action: 'অসাধারণ অনুমোদন', entity: 'ব্যাচ পেমেন্ট > ৫ লক্ষ', amount: '৳১২,০০,০০০', risk: 'উচ্চ', riskColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', ip: '192.168.1.42' },
  { timestamp: '১৪ জুলাই ২০২৫, ১৫:০০', user: 'রফিকুল ইসলাম', role: 'হাব ইনচার্জ', action: 'COD জমা সংশোধন', entity: 'COD-2025-0714-05', amount: '−৳৫০০', risk: 'উচ্চ', riskColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', ip: '192.168.2.15' },
  { timestamp: '১৪ জুলাই ২০২৫, ১৪:১০', user: 'তানভীর হাসান', role: 'অ্যাকাউন্ট্যান্ট', action: 'ব্যাংক রিকনসিলিয়েশন', entity: 'ডেশটাইম ****4521', amount: '—', risk: 'নিম্ন', riskColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', ip: '192.168.1.58' },
  { timestamp: '১৪ জুলাই ২০২৫, ১০:৩৫', user: 'সিস্টেম', role: 'অটো', action: 'অ্যানোমালি সনাক্ত', entity: 'COD ডিসক্রিপ্যান্সি', amount: '৳২,৩০০', risk: 'উচ্চ', riskColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', ip: '—' },
];

export default function AuditTrail() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">অডিট ট্রেইল</h2>
          <p className="text-sm text-muted-foreground mt-0.5">আর্থিক লেনদেনের সম্পূর্ণ অডিট লগ</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="অডিট লগ খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download size={14} />
            এক্সপোর্ট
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
          <CardTitle className="text-base">অডিট লগ এন্ট্রি</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">সময়</TableHead>
                  <TableHead className="hidden md:table-cell">ব্যবহারকারী</TableHead>
                  <TableHead>কার্যক্রম</TableHead>
                  <TableHead className="hidden lg:table-cell">এনটিটি</TableHead>
                  <TableHead>পরিমাণ</TableHead>
                  <TableHead>ঝুঁকি</TableHead>
                  <TableHead className="hidden md:table-cell">IP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditLogs.map((log, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6 text-xs text-muted-foreground whitespace-nowrap">{log.timestamp}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div>
                        <p className="text-sm font-medium">{log.user}</p>
                        <p className="text-xs text-muted-foreground">{log.role}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-sm">{log.action}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{log.entity}</TableCell>
                    <TableCell className="font-mono text-sm">{log.amount}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={log.riskColor}>{log.risk}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{log.ip}</TableCell>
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