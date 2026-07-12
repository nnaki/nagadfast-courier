'use client';

import { Route, MapPin, Clock, Fuel, TrendingUp, Navigation } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'অপটিমাইজড রুট', value: '৩৪০', change: 'আজকে', icon: Route, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সময় সাশ্রয়', value: '২০%', change: 'গড় প্রতি রুটে', icon: Clock, bg: 'from-sky-500 to-sky-600' },
  { label: 'ফুয়েল সাশ্রয়', value: '১৫%', change: 'প্রতি মাসে', icon: Fuel, bg: 'from-orange-500 to-orange-600' },
  { label: 'ডেলিভারি আউট', value: '৯৪.৫%', change: 'অন-টাইম', icon: TrendingUp, bg: 'from-purple-500 to-purple-600' },
];

const routes = [
  { id: 'R-০০১২', hub: 'মিরপুর হাব', rider: 'কামরুল ইসলাম', stops: 12, distance: '১৮.৫ কি.মি.', saved: '২৫ মি.', efficiency: 95, status: 'চলমান' },
  { id: 'R-০০১১', hub: 'উত্তরা হাব', rider: 'শাকিল আহমেদ', stops: 8, distance: '১৪.২ কি.মি.', saved: '১৮ মি.', efficiency: 91, status: 'চলমান' },
  { id: 'R-০০১০', hub: 'গুলশান হাব', rider: 'রাসেল মিয়া', stops: 15, distance: '২২.৩ কি.মি.', saved: '৩২ মি.', efficiency: 98, status: 'সম্পন্ন' },
  { id: 'R-০০০৯', hub: 'বনানী হাব', rider: 'সোহেল রানা', stops: 10, distance: '১৬.৭ কি.মি.', saved: '২০ মি.', efficiency: 88, status: 'সম্পন্ন' },
  { id: 'R-০০০৮', hub: 'মোহাম্মদপুর হাব', rider: 'জাহিদ হাসান', stops: 9, distance: '১৫.১ কি.মি.', saved: '১৫ মি.', efficiency: 85, status: 'চলমান' },
];

export default function RouteOptimization() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Navigation className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              রুট অপটিমাইজেশন
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">AI-চালিত ডেলিভারি রুট পরিকল্পনা ও অপটিমাইজেশন</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <MapPin size={14} /> ম্যাপ ভিউ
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

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সাম্প্রতিক রুট পরিকল্পনা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">রুট আইডি</TableHead>
                  <TableHead>হাব</TableHead>
                  <TableHead>রাইডার</TableHead>
                  <TableHead>স্টপ</TableHead>
                  <TableHead>দূরত্ব</TableHead>
                  <TableHead>সাশ্রয়</TableHead>
                  <TableHead>দক্ষতা</TableHead>
                  <TableHead className="pr-6">স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((route) => (
                  <TableRow key={route.id}>
                    <TableCell className="pl-6 font-mono text-sm">{route.id}</TableCell>
                    <TableCell className="font-medium">{route.hub}</TableCell>
                    <TableCell>{route.rider}</TableCell>
                    <TableCell className="text-center">{route.stops}</TableCell>
                    <TableCell className="font-mono text-sm">{route.distance}</TableCell>
                    <TableCell className="text-emerald-600 dark:text-emerald-400 font-medium">{route.saved}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={route.efficiency} className="h-2 w-16 [&>div]:bg-emerald-500" />
                        <span className="text-sm font-medium">{route.efficiency}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Badge
                        variant="secondary"
                        className={route.status === 'চলমান'
                          ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400'
                          : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'}
                      >
                        {route.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
            <Route size={24} />
          </div>
          <div>
            <p className="font-semibold text-sm">AI রুটিং সক্রিয়</p>
            <p className="text-purple-100 text-xs mt-0.5">রিয়েল-টাইম ট্রাফিক ডেটা সহ রুট প্ল্যানিং</p>
          </div>
        </div>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">আজকের মোট সাশ্রয়</p>
          <p className="text-2xl font-bold mt-1">85 ঘণ্টা</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">↑ 12% গত সপ্তাহের চেয়ে</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">CO₂ কমানো হয়েছে</p>
          <p className="text-2xl font-bold mt-1">230 কেজি</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">↑ 8% সবুজ ডেলিভারি</p>
        </Card>
      </div>
    </div>
  );
}