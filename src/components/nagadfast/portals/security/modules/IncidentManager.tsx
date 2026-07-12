'use client';

import { AlertTriangle, Shield, Clock, CheckCircle2, Plus, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'মোট ইনসিডেন্ট', value: '৪৮', change: 'এই মাসে ৭টি নতুন', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'সক্রিয় ইনসিডেন্ট', value: '২', change: '১টি ক্রিটিক্যাল', icon: Shield, bg: 'from-amber-500 to-amber-600' },
  { label: 'তদন্তাধীন', value: '৩', change: 'গড় রেজোলিউশন: ৪.২ ঘণ্টা', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'সমাধান হার', value: '৯১.৭%', change: 'গত মাসে ৮৯%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
];

const priorityClass: Record<string, string> = {
  'ক্রিটিক্যাল': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'উচ্চ': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'মধ্যম': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'নিম্ন': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
};

const incidents = [
  { id: 'INC-0048', title: 'ব্রুট ফোর্স লগইন অ্যাটাক', type: 'সাইবার আক্রমণ', priority: 'ক্রিটিক্যাল', assignee: 'করিম উদ্দিন', status: 'তদন্তাধীন', created: '২০২৪-১২-১৫ ১৪:২০', updated: '৫ মিনিট আগে' },
  { id: 'INC-0047', title: 'রাইডার GPS স্পুফিং সন্দেহ', type: 'ফ্রড', priority: 'উচ্চ', assignee: 'তানিয়া আক্তার', status: 'তদন্তাধীন', created: '২০২৪-১২-১৫ ১৪:২৮', updated: '১৫ মিনিট আগে' },
  { id: 'INC-0046', title: 'অননুমোদিত API অ্যাক্সেস', type: 'অ্যাক্সেস ভয়োলেশন', priority: 'উচ্চ', assignee: 'রাসেল আহমেদ', status: 'চলমান', created: '২০২৪-১২-১৫ ১০:০০', updated: '১ ঘণ্টা আগে' },
  { id: 'INC-0045', title: 'SQL ইনজেকশন চেষ্টা ব্লক', type: 'সাইবার আক্রমণ', priority: 'মধ্যম', assignee: 'করিম উদ্দিন', status: 'সম্পন্ন', created: '২০২৪-১২-১৪ ২২:১৫', updated: '৬ ঘণ্টা আগে' },
  { id: 'INC-0044', title: 'মার্চেন্ট ডাটা লিক সন্দেহ', type: 'ডাটা সিকিউরিটি', priority: 'মধ্যম', assignee: 'তানিয়া আক্তার', status: 'সম্পন্ন', created: '২০২৪-১২-১৪ ১৬:৩০', updated: '১ দিন আগে' },
  { id: 'INC-0043', title: 'ফিশিং ইমেইল রিপোর্ট', type: 'সোশ্যাল ইঞ্জিনিয়ারিং', priority: 'নিম্ন', assignee: 'রাসেল আহমেদ', status: 'সম্পন্ন', created: '২০২৪-১২-১৩ ০৯:৪৫', updated: '২ দিন আগে' },
  { id: 'INC-0042', title: 'রেট লিমিট অতিক্রম (API কী)', type: 'অ্যাক্সেস ভয়োলেশন', priority: 'নিম্ন', assignee: 'করিম উদ্দিন', status: 'সম্পন্ন', created: '২০২৪-১২-১২ ১১:০০', updated: '৩ দিন আগে' },
];

export default function IncidentManager() {
  const [search, setSearch] = useState('');
  const filtered = incidents.filter(
    (i) => i.title.includes(search) || i.type.includes(search) || i.assignee.includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="সিকিউরিটি ইনসিডেন্ট ম্যানেজার"
        description="সিকিউরিটি ঘটনা ট্র্যাকিং, তদন্ত ও সমাধান"
        action={{ label: 'নতুন ইনসিডেন্ট', icon: Plus, onClick: () => {} }}
      />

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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <CardTitle className="text-base">সকল ইনসিডেন্ট</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="ইনসিডেন্ট খুঁজুন..."
                className="pl-9 h-8 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[500px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">আইডি</TableHead>
                  <TableHead>শিরোনাম</TableHead>
                  <TableHead>ধরন</TableHead>
                  <TableHead>প্রায়োরিটি</TableHead>
                  <TableHead>দায়িত্বে</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead>শেষ আপডেট</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((inc) => (
                  <TableRow key={inc.id}>
                    <TableCell className="pl-6 font-mono text-xs">{inc.id}</TableCell>
                    <TableCell className="font-medium max-w-[220px] truncate">{inc.title}</TableCell>
                    <TableCell><Badge variant="secondary">{inc.type}</Badge></TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={priorityClass[inc.priority]}>
                        {inc.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{inc.assignee}</TableCell>
                    <TableCell><StatusBadge status={inc.status} /></TableCell>
                    <TableCell className="text-muted-foreground text-sm">{inc.updated}</TableCell>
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