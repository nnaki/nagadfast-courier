'use client';

import { Printer, Download, Search, CheckCircle2, QrCode, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';

const kpis = [
  { label: 'আজ প্রিন্ট', value: '১৪৫', change: '+২৮', icon: Printer, bg: 'from-orange-500 to-orange-600' },
  { label: 'পেন্ডিং লেবেল', value: '৩৮', change: '-৫', icon: FileText, bg: 'from-amber-500 to-amber-600' },
  { label: 'প্রিন্ট সম্পন্ন', value: '১,২৪৭', change: '+১২.৪%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'বাল্ক প্রিন্ট', value: '৫ ব্যাচ', change: '+২', icon: QrCode, bg: 'from-sky-500 to-sky-600' },
];

const labels = [
  { id: 'NF-২৪০১১৫', recipient: 'আকবর আলী', address: 'বাড়ি ১২, রোড ৫, মিরপুর ১০, ঢাকা', weight: '০.৫ কেজি', cod: '৳২,৪৫০', printed: true },
  { id: 'NF-২৪০১১৪', recipient: 'নাসরিন বেগম', address: 'ফ্ল্যাট ৪B, সোনালী টাওয়ার, ধানমন্ডি ২৭, ঢাকা', weight: '১.২ কেজি', cod: '৳১,৮০০', printed: true },
  { id: 'NF-২৪০১১৩', recipient: 'তানভীর হাসান', address: '৫/A, সেক্টর ৭, উত্তরা, ঢাকা', weight: '০.৩ কেজি', cod: '৳৩,২০০', printed: false },
  { id: 'NF-২৪০১১২', recipient: 'শারমিন আক্তার', address: 'বাড়ি ৪৫, ব্লক C, বনানী, ঢাকা', weight: '২.১ কেজি', cod: '৳৯৫০', printed: false },
  { id: 'NF-২৪০১১১', recipient: 'রাসেল মিয়া', address: '১২/৩, রোড ৯, মোহাম্মদপুর, ঢাকা', weight: '০.৮ কেজি', cod: '৳১,২৫০', printed: true },
  { id: 'NF-২৪০১১০', recipient: 'ফারহানা ইয়াসমিন', address: 'হোল্ডিং ৭৮, গুলশান অ্যাভিনিউ, ঢাকা', weight: '১.৫ কেজি', cod: '৳৪,১০০', printed: true },
  { id: 'NF-২৪০১০৯', recipient: 'ইমরান হোসেন', address: '২৩/১, মালিবাগ চৌরাস্তা, ঢাকা', weight: '০.৪ কেজি', cod: '৳২,৭৫০', printed: false },
];

export default function LabelPrint() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">লেবেল প্রিন্ট</h1>
          <p className="text-sm text-muted-foreground mt-1">শিপিং লেবেল তৈরি ও প্রিন্ট করুন</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm"><Download size={16} className="mr-1.5" />বাল্ক ডাউনলোড</Button>
          <Button size="sm"><Printer size={16} className="mr-1.5" />নির্বাচিত প্রিন্ট</Button>
        </div>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} আজকের হিসাব</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">লেবেল তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="পার্সেল আইডি খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6 w-10"></TableHead>
                  <TableHead>পার্সেল আইডি</TableHead>
                  <TableHead>প্রাপক</TableHead>
                  <TableHead className="hidden lg:table-cell">ঠিকানা</TableHead>
                  <TableHead className="hidden md:table-cell">ওজন</TableHead>
                  <TableHead>COD</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {labels.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="pl-6">
                      <Checkbox defaultChecked={l.printed} />
                    </TableCell>
                    <TableCell className="font-mono text-sm">{l.id}</TableCell>
                    <TableCell className="font-medium">{l.recipient}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground max-w-[200px] truncate">{l.address}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{l.weight}</TableCell>
                    <TableCell className="font-medium">{l.cod}</TableCell>
                    <TableCell>
                      {l.printed ? (
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">প্রিন্ট হয়েছে</Badge>
                      ) : (
                        <Badge variant="outline">পেন্ডিং</Badge>
                      )}
                    </TableCell>
                    <TableCell className="pr-6">
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Printer size={14} /></Button>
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