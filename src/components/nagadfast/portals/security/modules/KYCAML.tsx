'use client';

import { ShieldCheck, UserCheck, AlertTriangle, Clock, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { PageHeader, StatusBadge } from '../shared/PortalShared';

const kpis = [
  { label: 'মোট KYC আবেদন', value: '৮,৪৩২', change: '১২৫টি আজ জমা', icon: UserCheck, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'অনুমোদিত', value: '৭,৮৯০', change: '৯৩.৬% অনুমোদন হার', icon: ShieldCheck, bg: 'from-sky-500 to-sky-600' },
  { label: 'পেন্ডিং যাচাই', value: '৩৪২', change: '২৮টি হাই-রিস্ক', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সন্দেহজনক রিপোর্ট', value: '১৫', change: '৩টি নতুন এই সপ্তাহে', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
];

const verifications = [
  { id: 'KYC-2024-8431', name: 'রাহুল ইসলাম', type: 'মার্চেন্ট', risk: 'নিম্ন', score: 92, status: 'অনুমোদিত', date: '২০২৪-১২-১৫' },
  { id: 'KYC-2024-8430', name: 'ফাতেমা আক্তার', type: 'ফ্র্যাঞ্চাইজি', risk: 'মধ্যম', score: 78, status: 'পেন্ডিং', date: '২০২৪-১২-১৫' },
  { id: 'KYC-2024-8429', name: 'কামরুল হাসান', type: 'মার্চেন্ট', risk: 'উচ্চ', score: 45, status: 'তদন্তাধীন', date: '২০২৪-১২-১৪' },
  { id: 'KYC-2024-8428', name: 'সাবরিনা মুস্তারী', type: 'রাইডার', risk: 'নিম্ন', score: 96, status: 'অনুমোদিত', date: '২০২৪-১২-১৪' },
  { id: 'KYC-2024-8427', name: 'তানভীর আহমেদ', type: 'মার্চেন্ট', risk: 'নিম্ন', score: 88, status: 'অনুমোদিত', date: '২০২৪-১২-১৪' },
  { id: 'KYC-2024-8426', name: 'নুসরাত জাহান', type: 'ফ্র্যাঞ্চাইজি', risk: 'উচ্চ', score: 38, status: 'প্রত্যাখ্যাত', date: '২০২৪-১২-১৩' },
];

const riskColor = (r: string) => {
  if (r === 'উচ্চ') return 'destructive';
  if (r === 'মধ্যম') return 'secondary';
  return 'secondary';
};
const riskBadgeClass = (r: string) => {
  if (r === 'উচ্চ') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (r === 'মধ্যম') return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
  return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
};

export default function KYCAML() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="KYC / AML কমপ্লায়েন্স"
        description="জান-পরিচয় যাচাই ও মানি লন্ডারিং প্রতিরোধ"
        action={{ label: 'নতুন KYC আবেদন', icon: Plus, onClick: () => {} }}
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
          <CardTitle className="text-base">সাম্প্রতিক KYC/AML যাচাই</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">আইডি</TableHead>
                <TableHead>নাম</TableHead>
                <TableHead>ধরন</TableHead>
                <TableHead>ঝুঁকি</TableHead>
                <TableHead>স্কোর</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead className="pr-6">তারিখ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {verifications.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="pl-6 font-mono text-xs">{v.id}</TableCell>
                  <TableCell className="font-medium">{v.name}</TableCell>
                  <TableCell><Badge variant="secondary">{v.type}</Badge></TableCell>
                  <TableCell><Badge variant={riskColor(v.risk) as 'destructive' | 'secondary'} className={riskBadgeClass(v.risk)}>{v.risk}</Badge></TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 min-w-[100px]">
                      <Progress value={v.score} className="h-2 flex-1" />
                      <span className="text-xs text-muted-foreground w-8">{v.score}</span>
                    </div>
                  </TableCell>
                  <TableCell><StatusBadge status={v.status} /></TableCell>
                  <TableCell className="pr-6 text-muted-foreground text-sm">{v.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}