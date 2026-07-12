'use client';

import { Banknote, Clock, CheckCircle2, AlertTriangle, Truck, ArrowDownToLine } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট COD সংগ্রহ', value: '৳২.৮ কোটি', change: '+১৮% এই মাসে', icon: Banknote, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'পেন্ডিং কালেকশন', value: '৳৩২ লক্ষ', change: '৪৫টি পার্সেল বাকি', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'সফল ডেলিভারি', value: '৯৪.৭%', change: 'গত মাসে ৯২.১%', icon: CheckCircle2, bg: 'from-sky-500 to-sky-600' },
  { label: 'রিটার্ন COD', value: '৳৪.৫ লক্ষ', change: '১২টি বিরোধী পার্সেল', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
];

const codEntries = [
  { id: 'NF-48291', merchant: 'রহিম ইলেকট্রনিক্স', amount: '৳৩,৫০০', area: 'মিরপুর-১০', rider: 'করিম হোসেন', status: 'সংগৃহীত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৫ জুলাই ২০২৫' },
  { id: 'NF-48292', merchant: 'ফাতেমা ফ্যাশন', amount: '৳১,৮০০', area: 'ধানমন্ডি', rider: 'সাগর আলম', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', date: '১৫ জুলাই ২০২৫' },
  { id: 'NF-48293', merchant: 'টেক শপ বিডি', amount: '৳৮,৯০০', area: 'উত্তরা', rider: 'রাসেল মিয়া', status: 'সংগৃহীত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৪ জুলাই ২০২৫' },
  { id: 'NF-48294', merchant: 'আমিন ট্রেডার্স', amount: '৳২,১৫০', area: 'মোহাম্মদপুর', rider: 'নাসির উদ্দিন', status: 'প্রসেসিং', statusColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', date: '১৪ জুলাই ২০২৫' },
  { id: 'NF-48295', merchant: 'গ্রিন মার্ট', amount: '৳৫,৪০০', area: 'বনানী', rider: 'করিম হোসেন', status: 'ব্যর্থ', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: '১৪ জুলাই ২০২৫' },
  { id: 'NF-48296', merchant: 'দারুচিনি কিচেন', amount: '৳১,২০০', area: 'গুলশান', rider: 'সাগর আলম', status: 'সংগৃহীত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১৩ জুলাই ২০২৫' },
  { id: 'NF-48297', merchant: 'বুক হাউজ ২৪', amount: '৳৪,৭৫০', area: 'শাহবাগ', rider: 'রাসেল মিয়া', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', date: '১৩ জুলাই ২০২৫' },
  { id: 'NF-48298', merchant: 'স্মার্ট গ্যাজেট', amount: '৳১২,৮০০', area: 'বসুন্ধরা', rider: 'নাসির উদ্দিন', status: 'সংগৃহীত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '১২ জুলাই ২০২৫' },
];

const hubWiseCollection = [
  { hub: 'মিরপুর হাব', collected: '৳৮.৫ লক্ষ', target: '৳১০ লক্ষ', progress: 85 },
  { hub: 'উত্তরা হাব', collected: '৳৬.২ লক্ষ', target: '৳৮ লক্ষ', progress: 78 },
  { hub: 'ধানমন্ডি হাব', collected: '৳৫.৮ লক্ষ', target: '৳৬ লক্ষ', progress: 97 },
  { hub: 'বনানী হাব', collected: '৩.৪ লক্ষ', target: '৫ লক্ষ', progress: 68 },
];

export default function CODManagement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">COD ম্যানেজমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">ক্যাশ অন ডেলিভারি সংগ্রহ ও ট্র্যাকিং</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="অর্ডার ID খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <ArrowDownToLine size={14} />
            এক্সপোর্ট
          </Button>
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
              <span className="text-xs text-muted-foreground">{kpi.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="entries">
        <TabsList>
          <TabsTrigger value="entries">COD এন্ট্রি</TabsTrigger>
          <TabsTrigger value="hub-wise">হাবওয়াইজ</TabsTrigger>
        </TabsList>

        <TabsContent value="entries" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">সাম্প্রতিক COD সংগ্রহ</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">অর্ডার ID</TableHead>
                      <TableHead>মার্চেন্ট</TableHead>
                      <TableHead>পরিমাণ</TableHead>
                      <TableHead className="hidden md:table-cell">এলাকা</TableHead>
                      <TableHead className="hidden lg:table-cell">রাইডার</TableHead>
                      <TableHead>তারিখ</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {codEntries.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell className="pl-6 font-mono text-sm">{entry.id}</TableCell>
                        <TableCell className="font-medium">{entry.merchant}</TableCell>
                        <TableCell className="font-mono text-sm">{entry.amount}</TableCell>
                        <TableCell className="hidden md:table-cell text-muted-foreground">{entry.area}</TableCell>
                        <TableCell className="hidden lg:table-cell">{entry.rider}</TableCell>
                        <TableCell className="text-muted-foreground text-xs">{entry.date}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={entry.statusColor}>{entry.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hub-wise" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">হাবওয়াইজ COD সংগ্রহ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {hubWiseCollection.map((hub) => (
                <div key={hub.hub} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Truck size={14} className="text-muted-foreground" />
                      <span className="font-medium">{hub.hub}</span>
                    </div>
                    <span className="text-muted-foreground">{hub.collected} / {hub.target}</span>
                  </div>
                  <Progress value={hub.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}