'use client';

import { Receipt, FileText, Download, Clock, CheckCircle2, AlertCircle, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'মোট বিল', value: '৪৫', change: 'এই মাসে', icon: Receipt, bg: 'from-orange-500 to-orange-600' },
  { label: 'পরিশোধিত', value: '৩৮', change: '৳১,২৪,৫০০', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পেন্ডিং', value: '৫', change: '৳১৮,৭০০', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'অতিরিক্ত', value: '২', change: '৳৪,৩০০', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
];

const invoices = [
  { id: 'INV-২৫-০০১', period: 'জানুয়ারি ২০২৫', amount: '৳২৪,৫০০', due: '১৫ জানুয়ারি ২০২৫', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'INV-২৫-০০২', period: 'জানুয়ারি ২০২৫', amount: '৳৮,৭০০', due: '২০ জানুয়ারি ২০২৫', status: 'পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'INV-২৪-১২১', period: 'ডিসেম্বর ২০২৪', amount: '৳৩২,১০০', due: '১৫ ডিসেম্বর ২০২৪', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'INV-২৪-১২০', period: 'ডিসেম্বর ২০২৪', amount: '৳৪,৩০০', due: '২০ ডিসেম্বর ২০২৪', status: 'অতিরিক্ত', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  { id: 'INV-২৪-১১৯', period: 'নভেম্বর ২০২৪', amount: '৳২৮,৯০০', due: '১৫ নভেম্বর ২০২৪', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'INV-২৪-১১৮', period: 'নভেম্বর ২০২৪', amount: '৳১৫,৪৫০', due: '২০ নভেম্বর ২০২৪', status: 'পরিশোধিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function Billing() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">বিলিং</h1>
          <p className="text-sm text-muted-foreground mt-1">ইনভয়েস ও বিল পরিচালনা</p>
        </div>
        <Button variant="outline" size="sm"><Download size={16} className="mr-1.5" />সব ইনভয়েস ডাউনলোড</Button>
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">ইনভয়েস তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="ইনভয়েস নম্বর খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">ইনভয়েস নং</TableHead>
                  <TableHead>পিরিয়ড</TableHead>
                  <TableHead>পরিমাণ</TableHead>
                  <TableHead className="hidden sm:table-cell">দেওয়ার তারিখ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="pl-6 font-mono text-sm">{inv.id}</TableCell>
                    <TableCell className="text-sm">{inv.period}</TableCell>
                    <TableCell className="font-medium">{inv.amount}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{inv.due}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={inv.statusColor}>{inv.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Button variant="ghost" size="icon" className="h-8 w-8"><FileText size={14} /></Button>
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