'use client';

import { Map, Navigation, CheckCircle2, Clock, Package, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const kpis = [
  { label: 'আজকের টাস্ক', value: '৩২', change: '১৫ সম্পন্ন', icon: Map, bg: 'from-green-500 to-green-600' },
  { label: 'মোট পার্সেল', value: '৪৮', change: 'ডেলিভারি + পিকআপ', icon: Package, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সম্পন্ন', value: '১৫', change: '৪৬.৯%', icon: CheckCircle2, bg: 'from-amber-500 to-amber-600' },
  { label: 'বাকি সময়', value: '৫.৫ ঘণ্টা', change: 'শিফট শেষ: ৬PM', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const routes = [
  { id: 'R-০০১', from: 'মিরপুর হাব', to: 'মোহাম্মদপুর', parcels: 8, delivered: 5, status: 'চলমান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'R-০০২', from: 'মিরপুর হাব', to: 'ধানমন্ডি', parcels: 6, delivered: 3, status: 'চলমান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'R-০০৩', from: 'উত্তরা হাব', to: 'টঙ্গী', parcels: 12, delivered: 4, status: 'চলমান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'R-০০৪', from: 'গুলশান হাব', to: 'বনানী', parcels: 5, delivered: 0, status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'R-০০৫', from: 'মালিবাগ হাব', to: 'খিলগাঁও', parcels: 10, delivered: 3, status: 'চলমান', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'R-০০৬', from: 'যাত্রাবাড়ী হাব', to: 'ডেমরা', parcels: 7, delivered: 0, status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
];

const taskList = [
  { id: 'NF-২৪০১১৫', type: 'ডেলিভারি', address: 'বাড়ি ১২, মিরপুর ১০', amount: '৳২,৪৫০', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৪', type: 'ডেলিভারি', address: 'ফ্ল্যাট ৪B, ধানমন্ডি ২৭', amount: '৳১,৮০০', status: 'ডেলিভারি চেষ্টা', statusColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  { id: 'NF-২৪০১১৩', type: 'পিকআপ', address: 'রহিম শপ, উত্তরা', amount: '—', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'NF-২৪০১১২', type: 'ডেলিভারি', address: '৫/A, সেক্টর ৭, উত্তরা', amount: '৳৩,২০০', status: 'পথে', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { id: 'NF-২৪০১১১', type: 'রিটার্ন', address: 'বাড়ি ৪৫, বনানী', amount: '৳৯৫০', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
];

export default function RouteTasks() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">রুট ও টাস্ক</h1>
          <p className="text-sm text-muted-foreground mt-1">আজকের রুট ও ডেলিভারি টাস্ক</p>
        </div>
        <Button size="sm" className="bg-green-600 hover:bg-green-700">
          <Navigation size={16} className="mr-1.5" />নেভিগেশন শুরু
        </Button>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin size={18} className="text-green-600" />আজকের রুট
            </CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-4">
            <div className="max-h-80 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">রুট</TableHead>
                    <TableHead className="hidden sm:table-cell">থেকে</TableHead>
                    <TableHead>পার্সেল</TableHead>
                    <TableHead>ডেলিভার্ড</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {routes.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="pl-6 font-mono text-sm">{r.id}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm">{r.from} → {r.to}</TableCell>
                      <TableCell>{r.parcels}</TableCell>
                      <TableCell>{r.delivered}/{r.parcels}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={r.statusColor}>{r.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">টাস্ক কিউ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {taskList.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                    <Badge variant="outline" className="text-[10px]">{t.type}</Badge>
                  </div>
                  <p className="text-sm font-medium mt-0.5 truncate">{t.address}</p>
                  <p className="text-xs text-muted-foreground">COD: {t.amount}</p>
                </div>
                <Badge variant="secondary" className={`${t.statusColor} shrink-0 ml-2`}>{t.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}