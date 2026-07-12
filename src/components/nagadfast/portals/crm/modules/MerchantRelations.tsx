'use client';

import { Store, TrendingUp, TrendingDown, Star, AlertTriangle, MessageSquare, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'সক্রিয় মার্চেন্ট', value: '১,২৪০', change: '৪৫ জন নতুন এই মাসে', icon: Store, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় NPS', value: '৭২', change: 'গত মাসে ৬৮', icon: Star, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'এট্রিশন ঝুঁকি', value: '১৮', change: '৪.২% সক্রিয় মার্চেন্ট', icon: AlertTriangle, bg: 'from-red-500 to-red-600' },
  { label: 'মোঠ রেভিনিউ', value: '৳৪.২ কোটি', change: '+২২% এমটিডি', icon: TrendingUp, bg: 'from-sky-500 to-sky-600' },
];

const merchants = [
  { name: 'রহিম ইলেকট্রনিক্স', id: 'MER-1042', category: 'ইলেকট্রনিক্স', monthlyVolume: '৳৪.২ লক্ষ', orders: 285, nps: 85, health: 'সুস্থ', healthColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', lastContact: 'আজ', manager: 'ফারহানা' },
  { name: 'ফাতেমা ফ্যাশন', id: 'MER-0876', category: 'ফ্যাশন', monthlyVolume: '৳২.৮ লক্ষ', orders: 195, nps: 78, health: 'সুস্থ', healthColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', lastContact: 'গতকাল', manager: 'করিম' },
  { name: 'টেক শপ বিডি', id: 'MER-2103', category: 'ইলেকট্রনিক্স', monthlyVolume: '৳৬.৫ লক্ষ', orders: 420, nps: 92, health: 'সুস্থ', healthColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', lastContact: 'আজ', manager: 'ফারহানা' },
  { name: 'আমিন ট্রেডার্স', id: 'MER-0534', category: 'গ্রোসারি', monthlyVolume: '৳৮৫,০০০', orders: 62, nps: 45, health: 'ঝুঁকিতে', healthColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', lastContact: '৫ দিন আগে', manager: 'সাবরিনা' },
  { name: 'গ্রিন মার্ট', id: 'MER-1876', category: 'গ্রোসারি', monthlyVolume: '৳১.৫ লক্ষ', orders: 110, nps: 62, health: 'মাঝারি', healthColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', lastContact: '২ দিন আগে', manager: 'করিম' },
  { name: 'দারুচিনি কিচেন', id: 'MER-0912', category: 'খাদ্য', monthlyVolume: '৳১.২ লক্ষ', orders: 88, nps: 71, health: 'সুস্থ', healthColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', lastContact: 'গতকাল', manager: 'ফারহানা' },
  { name: 'স্মার্ট গ্যাজেট', id: 'MER-2450', category: 'ইলেকট্রনিক্স', monthlyVolume: '৳৮.২ লক্ষ', orders: 520, nps: 88, health: 'সুস্থ', healthColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', lastContact: 'আজ', manager: 'সাবরিনা' },
  { name: 'বুক হাউজ ২৪', id: 'MER-3201', category: 'বই', monthlyVolume: '৳৬২,০০০', orders: 240, nps: 58, health: 'মাঝারি', healthColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', lastContact: '৩ দিন আগে', manager: 'করিম' },
];

const recentActivities = [
  { merchant: 'রহিম ইলেকট্রনিক্স', activity: 'ভলিউম বৃদ্ধি — ২০% আপসেল', type: 'সুসংবাদ', typeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', date: 'আজ' },
  { merchant: 'আমিন ট্রেডার্স', activity: 'NPS ড্রপ — ডেলিভারি সমস্যা', type: 'সতর্কতা', typeColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', date: 'গতকাল' },
  { merchant: 'স্মার্ট গ্যাজেট', activity: 'নতুন API ইন্টিগ্রেশন সম্পন্ন', type: 'সুসংবাদ', typeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', date: 'গতকাল' },
  { merchant: 'বুক হাউজ ২৪', activity: 'বিলিং বিরোধ — পেমেন্ট পেন্ডিং', type: 'সতর্কতা', typeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', date: '২ দিন আগে' },
  { merchant: 'টেক শপ বিডি', activity: 'বার্ষিক চুক্তি নবায়ন', type: 'সুসংবাদ', typeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', date: '৩ দিন আগে' },
];

export default function MerchantRelations() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">মার্চেন্ট রিলেশন</h2>
          <p className="text-sm text-muted-foreground mt-0.5">মার্চেন্ট স্বাস্থ্য, সম্পর্ক ও NPS ট্র্যাকিং</p>
        </div>
        <div className="flex gap-2">
          <Input placeholder="মার্চেন্ট খুঁজুন..." className="w-48 h-9" />
          <Button variant="outline" size="sm" className="gap-1.5">
            <Phone size={14} />
            কল লগ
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

      <Tabs defaultValue="merchants">
        <TabsList>
          <TabsTrigger value="merchants">মার্চেন্ট তালিকা</TabsTrigger>
          <TabsTrigger value="activity">সাম্প্রতিক কার্যক্রম</TabsTrigger>
        </TabsList>

        <TabsContent value="merchants" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">মার্চেন্ট তালিকা</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">মার্চেন্ট</TableHead>
                      <TableHead className="hidden md:table-cell">ক্যাটাগরি</TableHead>
                      <TableHead>মাসিক ভলিউম</TableHead>
                      <TableHead className="hidden lg:table-cell">অর্ডার</TableHead>
                      <TableHead className="hidden lg:table-cell">NPS</TableHead>
                      <TableHead>স্বাস্থ্য</TableHead>
                      <TableHead className="hidden md:table-cell">রিলেশন ম্যানেজার</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {merchants.map((m) => (
                      <TableRow key={m.id}>
                        <TableCell className="pl-6">
                          <div>
                            <p className="font-medium">{m.name}</p>
                            <p className="text-xs text-muted-foreground">{m.id}</p>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{m.category}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{m.monthlyVolume}</TableCell>
                        <TableCell className="hidden lg:table-cell text-muted-foreground">{m.orders}</TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <div className="flex items-center gap-2">
                            <Progress value={m.nps} className="h-1.5 w-12" />
                            <span className={`text-xs font-mono ${m.nps >= 70 ? 'text-emerald-600 dark:text-emerald-400' : m.nps >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>{m.nps}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={m.healthColor}>{m.health}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm">{m.manager}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">সাম্প্রতিক মার্চেন্ট কার্যক্রম</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">মার্চেন্ট</TableHead>
                      <TableHead>কার্যক্রম</TableHead>
                      <TableHead>ধরন</TableHead>
                      <TableHead>তারিখ</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentActivities.map((a, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">{a.merchant}</TableCell>
                        <TableCell className="text-sm">{a.activity}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={a.typeColor}>{a.type}</Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{a.date}</TableCell>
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