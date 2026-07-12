'use client';

import { Box, Clock, CheckCircle2, AlertCircle, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট ফুলফিলমেন্ট', value: '৯৪৫', change: '+১৮.২%', icon: Box, bg: 'from-orange-500 to-orange-600' },
  { label: 'প্রসেসিং', value: '৬৭', change: '-২.১%', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সফল ডেলিভারি', value: '৮৭৮', change: '+২১.৫%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সমস্যাযুক্ত', value: '২৩', change: '-৩.৮%', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
];

const fulfillments = [
  { id: 'NF-২৪০১১৫', item: 'ওয়্যারলেস ইয়ারবাড', hub: 'মিরপুর হাব', rider: 'করিম হাওলাদার', eta: 'আজ ৩:০০ PM', status: 'ডেলিভারি হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'NF-২৪০১১৩', item: 'স্মার্টওয়াচ প্রো', hub: 'উত্তরা হাব', rider: 'সোহেল রানা', eta: 'আগামীকাল ১২:০০ PM', status: 'ইন-ট্রানজিট', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  { id: 'NF-২৪০১১০', item: 'USB-C চার্জার', hub: 'ধানমন্ডি হাব', rider: 'রফিকুল ইসলাম', eta: 'আজ ৫:০০ PM', status: 'রাইডার অ্যাসাইন', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { id: 'NF-২৪০১০৮', item: 'ল্যাপটপ স্ট্যান্ড', hub: 'গুলশান হাব', rider: 'অপেক্ষমান', eta: 'অনির্ধারিত', status: 'হাবে অপেক্ষমান', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'NF-২৪০১০৬', item: 'বেসিক টি-শার্ট', hub: 'যাত্রাবাড়ী হাব', rider: 'মাসুদ পারভেজ', eta: 'আজ ৪:৩০ PM', status: 'ডেলিভারি চেষ্টা', statusColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  { id: 'NF-২৪০১০৪', item: 'জিন্স প্যান্ট', hub: 'মালিবাগ হাব', rider: 'তানভীর আহমেদ', eta: 'আজ ৬:০০ PM', status: 'পিকআপ সম্পন্ন', statusColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
];

export default function Fulfillment() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">ফুলফিলমেন্ট ট্র্যাকিং</h1>
        <p className="text-sm text-muted-foreground mt-1">প্রতিটি পার্সেলের ফুলফিলমেন্ট প্রক্রিয়া ট্র্যাক করুন</p>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত মাসের তুলনায়</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">ফুলফিলমেন্ট স্ট্যাটাস</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="পার্সেল আইডি খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="all">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="all" className="text-xs">সব</TabsTrigger>
                <TabsTrigger value="transit" className="text-xs">ইন-ট্রানজিট</TabsTrigger>
                <TabsTrigger value="hub" className="text-xs">হাবে আছে</TabsTrigger>
                <TabsTrigger value="done" className="text-xs">সম্পন্ন</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">পার্সেল আইডি</TableHead>
                    <TableHead>পণ্য</TableHead>
                    <TableHead className="hidden md:table-cell">হাব</TableHead>
                    <TableHead>রাইডার</TableHead>
                    <TableHead className="hidden sm:table-cell">ETA</TableHead>
                    <TableHead>স্ট্যাটাস</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fulfillments.map((f) => (
                    <TableRow key={f.id}>
                      <TableCell className="pl-6 font-mono text-sm">{f.id}</TableCell>
                      <TableCell className="font-medium">{f.item}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{f.hub}</TableCell>
                      <TableCell className="text-sm">{f.rider}</TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{f.eta}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={f.statusColor}>{f.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}