'use client';

import { PackagePlus, Inbox, Clock, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../../shared/PortalShared';

const kpis = [
  { label: 'আজকের রিসিভড', value: '২৩৪', change: '৮৫টি প্রসেসড', icon: Inbox, bg: 'from-amber-500 to-amber-600' },
  { label: 'পেন্ডিং রিসিভিং', value: '৪৮', change: '১৫টি হাব থেকে আসছে', icon: PackagePlus, bg: 'from-sky-500 to-sky-600' },
  { label: 'ড্যামেজ পার্সেল', value: '৭', change: '৩% ড্যামেজ হার', icon: Clock, bg: 'from-red-500 to-red-600' },
  { label: 'QC পাস', value: '৯৭%', change: 'গত সপ্তাহে ৯৫%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
];

const items = [
  { po: 'PO-2024-4521', origin: 'ঢাকা হাব', items: 45, received: 45, status: 'সম্পন্ন', time: '১১:৩০' },
  { po: 'PO-2024-4520', origin: 'চট্টগ্রাম হাব', items: 62, received: 58, status: 'চলমান', time: '১০:১৫' },
  { po: 'PO-2024-4519', origin: 'সিলেট হাব', items: 38, received: 38, status: 'সম্পন্ন', time: '০৯:৪৫' },
  { po: 'PO-2024-4518', origin: 'রাজশাহী হাব', items: 51, received: 30, status: 'চলমান', time: '০৯:০০' },
  { po: 'PO-2024-4517', origin: 'খুলনা হাব', items: 28, received: 0, status: 'পেন্ডিং', time: '—' },
];

export default function WarehouseReceiving() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader title="রিসিভিং" description="ইনকামিং শিপমেন্ট রিসিভিং ও QC" />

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
        <CardHeader className="pb-3"><CardTitle className="text-base">রিসিভিং লগ</CardTitle></CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">PO নম্বর</TableHead>
                <TableHead>উৎস</TableHead>
                <TableHead>মোট আইটেম</TableHead>
                <TableHead>রিসিভড</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead className="pr-6">সময়</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.po}>
                  <TableCell className="pl-6 font-mono text-xs">{item.po}</TableCell>
                  <TableCell>{item.origin}</TableCell>
                  <TableCell>{item.items}</TableCell>
                  <TableCell className="font-semibold">{item.received}</TableCell>
                  <TableCell><StatusBadge status={item.status} /></TableCell>
                  <TableCell className="pr-6 text-muted-foreground text-sm">{item.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}