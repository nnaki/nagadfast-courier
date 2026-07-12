'use client';

import { Shield, Users, Lock, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { PageHeader, StatusBadge } from '../shared/PortalShared';

const kpis = [
  { label: 'মোট ভূমিকা', value: '১২', change: '২টি নতুন এই মাসে', icon: Shield, bg: 'from-red-500 to-red-600' },
  { label: 'সক্রিয় ইউজার', value: '১,২৪৮', change: '৮৫% রোল বরাদ্দকৃত', icon: Users, bg: 'from-amber-500 to-amber-600' },
  { label: 'পারমিশন রুল', value: '৩৪৬', change: '১৫টি আপডেট পেন্ডিং', icon: Lock, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'অ্যাক্সেস ডেনাইড (আজ)', value: '২৩', change: '৫টি সন্দেহজনক', icon: Shield, bg: 'from-sky-500 to-sky-600' },
];

const roles = [
  { name: 'সুপার অ্যাডমিন', users: 3, permissions: 'সম্পূর্ণ', status: 'সক্রিয়', lastModified: '২ ঘণ্টা আগে' },
  { name: 'হাব ম্যানেজার', users: 24, permissions: '১২৫', status: 'সক্রিয়', lastModified: '১ দিন আগে' },
  { name: 'ফাইন্যান্স অফিসার', users: 18, permissions: '৮৯', status: 'সক্রিয়', lastModified: '৩ দিন আগে' },
  { name: 'কল সেন্টার এজেন্ট', users: 65, permissions: '৪৫', status: 'সক্রিয়', lastModified: '৫ দিন আগে' },
  { name: 'রাইডার সুপারভাইজার', users: 12, permissions: '৫৬', status: 'সক্রিয়', lastModified: '১ সপ্তাহ আগে' },
  { name: 'মার্চেন্ট সাপোর্ট', users: 30, permissions: '৩৪', status: 'সক্রিয়', lastModified: '২ সপ্তাহ আগে' },
  { name: 'অডিটর (অস্থায়ী)', users: 4, permissions: '৬৭', status: 'নিষ্ক্রিয়', lastModified: '১ মাস আগে' },
];

export default function RBAC() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="রোল-ভিত্তিক অ্যাক্সেস কন্ট্রোল"
        description="ব্যবহারকারী ভূমিকা ও পারমিশন ম্যানেজমেন্ট"
        action={{ label: 'নতুন রোল', icon: Plus, onClick: () => {} }}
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
          <CardTitle className="text-base">সকল ভূমিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">রোলের নাম</TableHead>
                <TableHead>ইউজার সংখ্যা</TableHead>
                <TableHead>পারমিশন</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>শেষ পরিবর্তন</TableHead>
                <TableHead className="pr-6">টগল</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.map((r) => (
                <TableRow key={r.name}>
                  <TableCell className="pl-6 font-medium">{r.name}</TableCell>
                  <TableCell>{r.users} জন</TableCell>
                  <TableCell><Badge variant="secondary">{r.permissions}</Badge></TableCell>
                  <TableCell><StatusBadge status={r.status} /></TableCell>
                  <TableCell className="text-muted-foreground text-sm">{r.lastModified}</TableCell>
                  <TableCell className="pr-6">
                    <Switch defaultChecked={r.status === 'সক্রিয়'} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}