'use client';

import { Activity, Package, Truck, MapPin, Plus, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'সক্রিয় ফ্র্যাঞ্চাইজি', value: '৩৪', change: '৩টি নতুন এই মাসে', icon: Activity, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আজকের পার্সেল', value: '৪,৫২০', change: '১২% বৃদ্ধি', icon: Package, bg: 'from-amber-500 to-amber-600' },
  { label: 'ডেলিভারি সম্পন্ন', value: '৩,৮৯০', change: '৮৬.১% ডেলিভারি হার', icon: Truck, bg: 'from-sky-500 to-sky-600' },
  { label: 'কভারেজ এরিয়া', value: '৫৬', change: '৬৪টি জেলা কভার', icon: MapPin, bg: 'from-emerald-600 to-emerald-700' },
];

const franchises = [
  { name: 'নগদফাস্ট ঢাকা সাউথ', code: 'FR-DH-001', manager: 'আব্দুল করিম', area: 'ঢাকা দক্ষিণ', parcels: '১,২৪০', riders: '৪৫', status: 'সক্রিয়' },
  { name: 'নগদফাস্ট চট্টগ্রাম', code: 'FR-CT-001', manager: 'মোহাম্মদ রফিক', area: 'চট্টগ্রাম মেট্রো', parcels: '৮৯০', riders: '৩২', status: 'সক্রিয়' },
  { name: 'নগদফাস্ট সিলেট', code: 'FR-SL-001', manager: 'ফারহানা ইয়াসমিন', area: 'সিলেট বিভাগ', parcels: '৫৪০', riders: '১৮', status: 'সক্রিয়' },
  { name: 'নগদফাস্ট রাজশাহী', code: 'FR-RJ-001', manager: 'নজরুল ইসলাম', area: 'রাজশাহী বিভাগ', parcels: '৬২০', riders: '২২', status: 'সক্রিয়' },
  { name: 'নগদফাস্ট খুলনা', code: 'FR-KH-001', manager: 'তাসনিম আক্তার', area: 'খুলনা বিভাগ', parcels: '৪১০', riders: '১৫', status: 'সক্রিয়' },
  { name: 'নগদফাস্ট বরিশাল', code: 'FR-BS-001', manager: 'শাকিল আহমেদ', area: 'বরিশাল বিভাগ', parcels: '২৮০', riders: '১০', status: 'চলমান' },
  { name: 'নগদফাস্ট রংপুর', code: 'FR-RP-001', manager: 'মাহমুদুল হক', area: 'রংপুর বিভাগ', parcels: '৩৫০', riders: '১২', status: 'সক্রিয়' },
  { name: 'নগদফাস্ট ময়মনসিংহ', code: 'FR-MY-001', manager: '—', area: 'ময়মনসিংহ বিভাগ', parcels: '১৯০', riders: '০', status: 'পেন্ডিং' },
];

export default function FranchiseOperations() {
  const [search, setSearch] = useState('');
  const filtered = franchises.filter(
    (f) => f.name.includes(search) || f.area.includes(search) || f.code.includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="ফ্র্যাঞ্চাইজি অপারেশনস"
        description="সকল ফ্র্যাঞ্চাইজির অপারেশনাল ব্যবস্থাপনা"
        action={{ label: 'নতুন ফ্র্যাঞ্চাইজি', icon: Plus, onClick: () => {} }}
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
            <CardTitle className="text-base">ফ্র্যাঞ্চাইজি তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="ফ্র্যাঞ্চাইজি খুঁজুন..."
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
                  <TableHead className="pl-6">কোড</TableHead>
                  <TableHead>নাম</TableHead>
                  <TableHead>ম্যানেজার</TableHead>
                  <TableHead>এরিয়া</TableHead>
                  <TableHead>আজকের পার্সেল</TableHead>
                  <TableHead>রাইডার</TableHead>
                  <TableHead className="pr-6">স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((f) => (
                  <TableRow key={f.code}>
                    <TableCell className="pl-6 font-mono text-xs">{f.code}</TableCell>
                    <TableCell className="font-medium">{f.name}</TableCell>
                    <TableCell className="text-sm">{f.manager}</TableCell>
                    <TableCell><Badge variant="secondary">{f.area}</Badge></TableCell>
                    <TableCell className="font-semibold">{f.parcels}</TableCell>
                    <TableCell className="text-sm">{f.riders} জন</TableCell>
                    <TableCell className="pr-6"><StatusBadge status={f.status} /></TableCell>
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