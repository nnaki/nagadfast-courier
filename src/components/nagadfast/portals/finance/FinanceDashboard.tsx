'use client';

import { DollarSign, Banknote, TrendingUp, FileSearch, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'মোট রেভিনিউ (এমটিডি)', value: '৳৪.২ কোটি', change: '+২২% গত মাসের চেয়ে', icon: DollarSign, bg: 'from-sky-500 to-sky-600' },
  { label: 'COD কালেকশন', value: '৳২.৮ কোটি', change: 'আজকের ব্যালেন্স', icon: Banknote, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পেন্ডিং সেটেলমেন্ট', value: '৳৪৫ লক্ষ', change: '১২০টি পেন্ডিং', icon: TrendingUp, bg: 'from-amber-500 to-amber-600' },
  { label: 'অডিট পেন্ডিং', value: '৮', change: '৩টি ওভারডিউ', icon: FileSearch, bg: 'from-red-500 to-red-600' },
];

const activities = [
  { type: 'সেটেলমেন্ট', entity: 'রহিম ইলেকট্রনিক্স', amount: '৳২,৪৫,০০০', date: 'আজ', status: 'সম্পন্ন', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { type: 'COD জমা', entity: 'মিরপুর হাব', amount: '৳৮,৫০,০০০', date: 'আজ', status: 'ভেরিফাইড', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { type: 'রাইডার পেমেন্ট', entity: '৩৫ জন রাইডার', amount: '৳১,২০,০০০', date: 'গতকাল', status: 'প্রসেসিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { type: 'রিফান্ড', entity: 'ফাতেমা ফ্যাশন', amount: '৳১,৮০০', date: 'গতকাল', status: 'অনুমোদিত', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { type: 'VAT ফাইলিং', entity: 'জুলাই ২০২৫', amount: '৳১২.৫ লক্ষ', date: 'এই সপ্তাহে', status: 'পেন্ডিং', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
];

export default function FinanceDashboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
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
          <CardTitle className="text-base">সাম্প্রতিক কার্যক্রম</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">ধরন</TableHead>
                <TableHead>এনটিটি</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead>তারিখ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((a, i) => (
                <TableRow key={i}>
                  <TableCell className="pl-6 font-medium">{a.type}</TableCell>
                  <TableCell>{a.entity}</TableCell>
                  <TableCell className="font-mono text-sm">{a.amount}</TableCell>
                  <TableCell className="text-muted-foreground">{a.date}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI সহায়তা সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">AI-চালিত অ্যানোমালি ডিটেকশন ও ক্যাশ ফ্লো ফোরকাস্টিং চালু আছে।</p>
        </div>
      </div>
    </div>
  );
}