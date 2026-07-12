'use client';

import { Hand, Package, Clock, Truck, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'আজকের পিক', value: '৩১২', change: '২৪৫টি সম্পন্ন', icon: Hand, bg: 'from-amber-500 to-amber-600' },
  { label: 'পেন্ডিং পিক', value: '৬৭', change: '৩২টি জরুরি', icon: Clock, bg: 'from-red-500 to-red-600' },
  { label: 'গড় পিক টাইম', value: '৪.২ মি', change: 'টার্গেট: ৫ মি', icon: Package, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ডিসপ্যাচ রেডি', value: '১৮৯', change: 'রাইডার অপেক্ষমান', icon: Truck, bg: 'from-sky-500 to-sky-600' },
];

const picks = [
  { order: 'ORD-48291', items: 3, location: 'A-12-03', picker: 'রাসেল আহমেদ', priority: 'জরুরি', status: 'সম্পন্ন', time: '১৪:২৫' },
  { order: 'ORD-48290', items: 1, location: 'B-08-01', picker: 'তানিয়া আক্তার', priority: 'সাধারণ', status: 'সম্পন্ন', time: '১৪:২০' },
  { order: 'ORD-48289', items: 5, location: 'C-15-02, A-03-01', picker: 'কামরুল ইসলাম', priority: 'জরুরি', status: 'চলমান', time: '—' },
  { order: 'ORD-48288', items: 2, location: 'D-05-04', picker: '—', priority: 'সাধারণ', status: 'পেন্ডিং', time: '—' },
  { order: 'ORD-48287', items: 1, location: 'A-20-01', picker: '—', priority: 'জরুরি', status: 'পেন্ডিং', time: '—' },
  { order: 'ORD-48286', items: 4, location: 'B-12-02, C-08-01', picker: 'রাসেল আহমেদ', priority: 'সাধারণ', status: 'চলমান', time: '—' },
];

const priorityClass: Record<string, string> = {
  'জরুরি': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'সাধারণ': 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400',
};

export default function WarehousePicking() {
  const [search, setSearch] = useState('');
  const filtered = picks.filter((p) => p.order.includes(search) || p.picker.includes(search));

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader title="পিকিং" description="অর্ডার পিকিং ও প্যাকিং ম্যানেজমেন্ট" />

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
            <CardTitle className="text-base">পিক লিস্ট</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="অর্ডার/পিকার খুঁজুন..."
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
                  <TableHead className="pl-6">অর্ডার</TableHead>
                  <TableHead>আইটেম</TableHead>
                  <TableHead>লোকেশন</TableHead>
                  <TableHead>পিকার</TableHead>
                  <TableHead>প্রায়োরিটি</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="pr-6">সময়</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.order}>
                    <TableCell className="pl-6 font-mono text-xs">{p.order}</TableCell>
                    <TableCell>{p.items} টি</TableCell>
                    <TableCell><code className="text-xs bg-muted px-1.5 py-0.5 rounded">{p.location}</code></TableCell>
                    <TableCell className="text-sm">{p.picker}</TableCell>
                    <TableCell><Badge variant="secondary" className={priorityClass[p.priority]}>{p.priority}</Badge></TableCell>
                    <TableCell><StatusBadge status={p.status} /></TableCell>
                    <TableCell className="pr-6 text-muted-foreground text-sm">{p.time}</TableCell>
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