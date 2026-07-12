'use client';

import { FileSearch, Shield, AlertTriangle, Download, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'মোট লগ (আজ)', value: '১২,৪৫০', change: '১৮% গত সপ্তাহের তুলনায়', icon: FileSearch, bg: 'from-sky-500 to-sky-600' },
  { label: 'সন্দেহজনক', value: '৩', change: '২টি স্বয়ংক্রিয়ভাবে ফ্ল্যাগ', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'অথেনটিকেশন', value: '৮,২৩৪', change: '৬৬.১% মোট লগ', icon: Shield, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রিপোর্ট এক্সপোর্ট', value: '১৭', change: 'এই মাসে ১৭টি ডাউনলোড', icon: Download, bg: 'from-amber-500 to-amber-600' },
];

const severityClass: Record<string, string> = {
  'তথ্য': 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  'সতর্ক': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'সন্দেহজনক': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'গুরুতর': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const logs = [
  { time: '১৪:৩২:১৫', user: 'admin@nagadfast.com', action: 'লগইন সফল', category: 'অথেনটিকেশন', ip: '১০৩.১০৫.xx.xx', severity: 'তথ্য' },
  { time: '১৪:৩০:০২', user: 'system', action: 'API রেট লিমিট অতিক্রম — কী nf_live_a1b2', category: 'API', ip: '—', severity: 'সতর্ক' },
  { time: '১৪:২৮:৪৪', user: 'rider_2048', action: 'জিপিএস লোকেশন স্পুফিং সন্দেহ', category: 'সিকিউরিটি', ip: '১৭২.১৬.xx.xx', severity: 'সন্দেহজনক' },
  { time: '১৪:২৫:১০', user: 'hub_mgr@dhaka', action: 'বাল্ক অর্ডার রিফান্ড (৫০টি)', category: 'ফাইন্যান্স', ip: '১১৫.১৮৭.xx.xx', severity: 'সতর্ক' },
  { time: '১৪:২০:৩৩', user: 'unknown', action: 'ব্রুট ফোর্স লগইন চেষ্টা (৫ বার ব্যর্থ)', category: 'অথেনটিকেশন', ip: '১৯২.১৬৮.xx.xx', severity: 'গুরুতর' },
  { time: '১৪:১৮:০০', user: 'system', action: 'ফায়ারওয়াল রুল আপডেট — IP ব্লক যোগ', category: 'ফায়ারওয়াল', ip: '—', severity: 'তথ্য' },
  { time: '১৪:১৫:২২', user: 'kyc_officer', action: 'হাই-রিস্ক KYC ম্যানুয়ালি অনুমোদন', category: 'KYC', ip: '১০৩.১০৫.xx.xx', severity: 'সতর্ক' },
  { time: '১৪:১০:০৫', user: 'api_service', action: 'ডাটাবেস ব্যাকআপ সম্পন্ন', category: 'সিস্টেম', ip: '—', severity: 'তথ্য' },
  { time: '১৪:০৫:৪৮', user: 'merchant_892', action: 'অনুমোদন ছাড়া পেমেন্ট API কল', category: 'API', ip: '১৭৩.২৪৯.xx.xx', severity: 'সন্দেহজনক' },
  { time: '১৪:০০:০০', user: 'system', action: 'দৈনিক সিকিউরিটি স্ক্যান সম্পন্ন', category: 'সিস্টেম', ip: '—', severity: 'তথ্য' },
];

export default function SecurityAuditLog() {
  const [search, setSearch] = useState('');

  const filtered = logs.filter(
    (l) =>
      l.action.includes(search) ||
      l.user.includes(search) ||
      l.category.includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="সিকিউরিটি অডিট লগ"
        description="সকল সিকিউরিটি ইভেন্টের বিস্তারিত লগ"
        action={{ label: 'রিপোর্ট ডাউনলোড', icon: Download, onClick: () => {} }}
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
            <CardTitle className="text-base">অডিট লগ এন্ট্রি</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="লগ খুঁজুন..."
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
                  <TableHead className="pl-6 w-[90px]">সময়</TableHead>
                  <TableHead>ব্যবহারকারী</TableHead>
                  <TableHead>অ্যাকশন</TableHead>
                  <TableHead>ক্যাটাগরি</TableHead>
                  <TableHead>IP</TableHead>
                  <TableHead className="pr-6">গুরুত্ব</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((l, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{l.time}</TableCell>
                    <TableCell className="font-mono text-xs">{l.user}</TableCell>
                    <TableCell className="max-w-[280px] truncate text-sm">{l.action}</TableCell>
                    <TableCell><Badge variant="secondary">{l.category}</Badge></TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{l.ip}</TableCell>
                    <TableCell className="pr-6">
                      <Badge variant="secondary" className={severityClass[l.severity]}>
                        {l.severity}
                      </Badge>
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