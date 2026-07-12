'use client';

import { ArrowDownToLine, Package, Clock, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { PageHeader, StatusBadge } from '../../shared/PortalShared';

const kpis = [
  { label: 'পুটঅ্যাওয়ে (আজ)', value: '১৮৫', change: '৯৫% সম্পন্ন', icon: ArrowDownToLine, bg: 'from-amber-500 to-amber-600' },
  { label: 'পেন্ডিং', value: '১২', change: '৫টি প্রায়োরিটি', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'স্টোরেজ ব্যবহার', value: '৭৪%', change: '১,২৪০/১,৬৮০ লোকেশন', icon: Package, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সঠিকতা', value: '৯৯.২%', change: 'স্ক্যান ভিত্তিক', icon: CheckCircle2, bg: 'from-sky-500 to-sky-600' },
];

const tasks = [
  { batch: 'BATCH-2024-0891', sku: 'NF-BOX-S', qty: 120, location: 'A-12-03', status: 'সম্পন্ন', operator: 'জাহিদ হাসান' },
  { batch: 'BATCH-2024-0890', sku: 'NF-BOX-M', qty: 85, location: 'B-08-01', status: 'সম্পন্ন', operator: 'রিফাত আক্তার' },
  { batch: 'BATCH-2024-0889', sku: 'NF-ENV-L', qty: 200, location: 'C-15-02', status: 'চলমান', operator: 'কামরুল ইসলাম' },
  { batch: 'BATCH-2024-0888', sku: 'NF-TAPE-W', qty: 150, location: 'A-20-01', status: 'পেন্ডিং', operator: '—' },
  { batch: 'BATCH-2024-0887', sku: 'NF-LBL-S', qty: 300, location: 'D-05-04', status: 'পেন্ডিং', operator: '—' },
];

export default function WarehousePutaway() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader title="পুটঅ্যাওয়ে" description="ইনকামিং আইটেম স্টোরেজ লোকেশনে স্থাপন" />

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
        <CardHeader className="pb-3"><CardTitle className="text-base">স্টোরেজ ব্যবহার</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {[
            { zone: 'Zone A (ছোট পার্সেল)', used: 420, total: 500 },
            { zone: 'Zone B (মাঝারি পার্সেল)', used: 340, total: 480 },
            { zone: 'Zone C (বড় পার্সেল)', used: 280, total: 400 },
            { zone: 'Zone D (সামগ্রী)', used: 200, total: 300 },
          ].map((z) => (
            <div key={z.zone} className="flex items-center gap-4">
              <span className="text-sm min-w-[180px]">{z.zone}</span>
              <Progress value={(z.used / z.total) * 100} className="h-2.5 flex-1" />
              <span className="text-xs text-muted-foreground w-20 text-right">{z.used}/{z.total}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-base">পুটঅ্যাওয়ে টাস্ক</CardTitle></CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">ব্যাচ</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead>লোকেশন</TableHead>
                <TableHead>অপারেটর</TableHead>
                <TableHead className="pr-6">স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((t) => (
                <TableRow key={t.batch}>
                  <TableCell className="pl-6 font-mono text-xs">{t.batch}</TableCell>
                  <TableCell className="font-mono text-xs">{t.sku}</TableCell>
                  <TableCell>{t.qty}</TableCell>
                  <TableCell><code className="text-xs bg-muted px-2 py-0.5 rounded">{t.location}</code></TableCell>
                  <TableCell className="text-sm">{t.operator}</TableCell>
                  <TableCell className="pr-6"><StatusBadge status={t.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}