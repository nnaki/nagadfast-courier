'use client';

import { User, Package, MessageSquare, Star, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'মোট গ্রাহক', value: '২.৪ লক্ষ', change: 'এই মাসে ১২,৫০০ জন নতুন', icon: User, bg: 'from-amber-500 to-amber-600' },
  { label: 'সক্রিয় গ্রাহক', value: '১.৮ লক্ষ', change: '৭৫% সক্রিয়তা', icon: TrendingUp, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় CSAT', value: '৪.২/৫', change: 'গত মাসে ৪.০/৫', icon: Star, bg: 'from-sky-500 to-sky-600' },
  { label: 'পেন্ডিং অভিযোগ', value: '২৪', change: '৫টি জরুরি', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
];

const customers = [
  { name: 'মোঃ সাকিব হাসান', phone: '০১৭১২-৩৪৫৬৭৮', totalOrders: 42, totalSpent: '৳১,২৪,৫০০', avgRating: 4.8, lastOrder: '১৫ জুলাই ২০২৫', segment: 'ভিআইপি', segmentColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'তাসনিম আক্তার', phone: '০১৮১৫-২৩৪৫৬৭', totalOrders: 28, totalSpent: '৳৭৮,২০০', avgRating: 4.5, lastOrder: '১৪ জুলাই ২০২৫', segment: 'নিয়মিত', segmentColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { name: 'রাকিব আহমেদ', phone: '০১৬১৮-৪৫৬৭৮৯', totalOrders: 15, totalSpent: '৳৩৫,৮০০', avgRating: 4.2, lastOrder: '১২ জুলাই ২০২৫', segment: 'নিয়মিত', segmentColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { name: 'সামিয়া রহমান', phone: '০১৯১২-৫৬৭৮৯০', totalOrders: 8, totalSpent: '৳১৮,৫০০', avgRating: 3.8, lastOrder: '১০ জুলাই ২০২৫', segment: 'নতুন', segmentColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { name: 'আরিফুল ইসলাম', phone: '০১৫১১-৬৭৮৯০১', totalOrders: 65, totalSpent: '৳২,৪৫,০০০', avgRating: 4.9, lastOrder: '১৫ জুলাই ২০২৫', segment: 'ভিআইপি', segmentColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { name: 'নুসরাত জাহান', phone: '০১৭১৩-৭৮৯০১২', totalOrders: 3, totalSpent: '৳৫,২০০', avgRating: 0, lastOrder: '০৮ জুলাই ২০২৫', segment: 'নতুন', segmentColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400' },
  { name: 'মোঃ ইমরান হোসেন', phone: '০১৮১৪-৮৯০১২৩', totalOrders: 22, totalSpent: '৳৬২,৩০০', avgRating: 4.0, lastOrder: '১৩ জুলাই ২০২৫', segment: 'নিয়মিত', segmentColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { name: 'ফারিয়াল আলম', phone: '০১৬১৫-৯০১২৩৪', totalOrders: 51, totalSpent: '৳১,৮৫,৪০০', avgRating: 4.7, lastOrder: '১৫ জুলাই ২০২৫', segment: 'ভিআইপি', segmentColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
];

const supportInteractions = [
  { customer: 'তাসনিম আক্তার', type: 'রিটার্ন রিকোয়েস্ট', status: 'খোলা', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', priority: 'মাঝারি', priorityColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', date: '১৫ জুলাই ২০২৫' },
  { customer: 'নুসরাত জাহান', type: 'ডেলিভারি বিলম্ব', status: 'খোলা', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', priority: 'উচ্চ', priorityColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: '১৫ জুলাই ২০২৫' },
  { customer: 'রাকিব আহমেদ', type: 'পার্সেল ক্ষতিগ্রস্ত', status: 'সমাধান হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', priority: 'উচ্চ', priorityColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: '১৪ জুলাই ২০২৫' },
  { customer: 'মোঃ সাকিব হাসান', type: 'প্রশংসা', status: 'বন্ধ', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', priority: 'নিম্ন', priorityColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', date: '১৪ জুলাই ২০২৫' },
];

export default function Customer360() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">কাস্টমার ৩৬০°</h2>
          <p className="text-sm text-muted-foreground mt-0.5">গ্রাহক প্রোফাইল, আচরণ ও সম্পর্ক ব্যবস্থাপনা</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="গ্রাহক খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <MessageSquare size={14} />
            মেসেজ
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

      <Tabs defaultValue="customers">
        <TabsList>
          <TabsTrigger value="customers">গ্রাহক তালিকা</TabsTrigger>
          <TabsTrigger value="support">সাপোর্ট ইন্টারঅ্যাকশন</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">শীর্ষ গ্রাহক</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">গ্রাহক</TableHead>
                      <TableHead className="hidden md:table-cell">ফোন</TableHead>
                      <TableHead>মোট অর্ডার</TableHead>
                      <TableHead>মোট খরচ</TableHead>
                      <TableHead className="hidden lg:table-cell">রেটিং</TableHead>
                      <TableHead>সেগমেন্ট</TableHead>
                      <TableHead className="hidden md:table-cell">শেষ অর্ডার</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customers.map((c, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">{c.name}</TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">{c.phone}</TableCell>
                        <TableCell className="text-sm">{c.totalOrders}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{c.totalSpent}</TableCell>
                        <TableCell className="hidden lg:table-cell text-sm">{c.avgRating > 0 ? `⭐ ${c.avgRating}` : '—'}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={c.segmentColor}>{c.segment}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-xs text-muted-foreground">{c.lastOrder}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="support" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">সাম্প্রতিক সাপোর্ট ইন্টারঅ্যাকশন</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">গ্রাহক</TableHead>
                      <TableHead>ধরন</TableHead>
                      <TableHead>অগ্রাধিকার</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                      <TableHead>তারিখ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {supportInteractions.map((s, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">{s.customer}</TableCell>
                        <TableCell className="text-sm">{s.type}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={s.priorityColor}>{s.priority}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={s.statusColor}>{s.status}</Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{s.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}