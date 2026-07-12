'use client';

import { LayoutDashboard, Star, Plus, Eye, BarChart3, PieChart, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const dashboards = [
  { id: 'D-০১', name: 'CEO ওভারভিউ', creator: 'সুপার অ্যাডমিন', views: 245, widgets: 12, lastModified: '২ ঘণ্টা আগে', isPublic: true, starred: true },
  { id: 'D-০২', name: 'মাসিক রেভিনিউ ড্যাশবোর্ড', creator: 'ফাইন্যান্স টিম', views: 189, widgets: 8, lastModified: '১ দিন আগে', isPublic: true, starred: true },
  { id: 'D-০৩', name: 'অপারেশন মনিটরিং', creator: 'অপস ম্যানেজার', views: 156, widgets: 15, lastModified: '৩ ঘণ্টা আগে', isPublic: false, starred: false },
  { id: 'D-০৪', name: 'রাইডার পারফরম্যান্স', creator: 'HRM টিম', views: 120, widgets: 10, lastModified: '৫ ঘণ্টা আগে', isPublic: true, starred: false },
  { id: 'D-০৫', name: 'গ্রাহক অভিজ্ঞতা', creator: 'CRM টিম', views: 98, widgets: 7, lastModified: '১ দিন আগে', isPublic: false, starred: true },
  { id: 'D-০৬', name: 'ফ্রড মনিটরিং', creator: 'সিকিউরিটি টিম', views: 210, widgets: 9, lastModified: '৩০ মিনিট আগে', isPublic: true, starred: true },
  { id: 'D-০৭', name: 'হাব ক্যাপাসিটি', creator: 'অপস টিম', views: 75, widgets: 6, lastModified: '২ দিন আগে', isPublic: false, starred: false },
];

const popularWidgets = [
  { widget: 'অর্ডার ট্রেন্ড (লাইন চার্ট)', usage: 42, type: 'চার্ট' },
  { widget: 'রেভিনিউ বিভাজন (পাই চার্ট)', usage: 38, type: 'চার্ট' },
  { widget: 'টপ মার্চেন্ট (টেবিল)', usage: 35, type: 'টেবিল' },
  { widget: 'হাব পারফরম্যান্স (বার চার্ট)', usage: 28, type: 'চার্ট' },
  { widget: 'লাইভ অর্ডার ফিড (স্ট্রিম)', usage: 25, type: 'লাইভ' },
];

export default function CustomDashboards() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 p-2.5">
            <LayoutDashboard className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">কাস্টম ড্যাশবোর্ড</h2>
            <p className="text-sm text-muted-foreground">কাস্টমাইজড BI ড্যাশবোর্ড তৈরি ও পরিচালনা</p>
          </div>
        </div>
        <Button size="sm" className="gap-2 bg-sky-600 hover:bg-sky-700 text-white">
          <Plus size={14} /> নতুন ড্যাশবোর্ড
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'মোট ড্যাশবোর্ড', value: '২৪', change: '৮টি পাবলিক', icon: LayoutDashboard, bg: 'from-sky-500 to-sky-600' },
          { label: 'মোট উইজেট', value: '১৮৫', change: '৩২ ধরনের', icon: BarChart3, bg: 'from-emerald-500 to-emerald-600' },
          { label: 'সক্রিয় ব্যবহারকারী', value: '৪৫', change: 'এই সপ্তাহে', icon: Users, bg: 'from-orange-500 to-orange-600' },
          { label: 'ডেটা সোর্স', value: '১২', change: 'সংযুক্ত', icon: PieChart, bg: 'from-purple-500 to-purple-600' },
        ].map((kpi) => (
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
          <CardTitle className="text-base">সকল ড্যাশবোর্ড</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[400px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">নাম</TableHead>
                  <TableHead>তৈরিকারক</TableHead>
                  <TableHead>উইজেট</TableHead>
                  <TableHead>ভিউ</TableHead>
                  <TableHead>শেষ পরিবর্তন</TableHead>
                  <TableHead>অ্যাক্সেস</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dashboards.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-2">
                        {d.starred && <Star size={14} className="text-yellow-500 fill-yellow-500" />}
                        <span className="font-medium">{d.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{d.creator}</TableCell>
                    <TableCell className="font-mono text-sm">{d.widgets}</TableCell>
                    <TableCell className="font-mono text-sm">{d.views}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{d.lastModified}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={d.isPublic ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400'}>
                        {d.isPublic ? 'পাবলিক' : 'প্রাইভেট'}
                      </Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                        <Eye size={12} /> দেখুন
                      </Button>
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
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp size={16} className="text-sky-500" />
            জনপ্রিয় উইজেট
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {popularWidgets.map((w, i) => (
            <div key={w.widget} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex size-6 items-center justify-center rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400 text-xs font-bold">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-medium">{w.widget}</p>
                  <p className="text-xs text-muted-foreground">{w.type}</p>
                </div>
              </div>
              <Badge variant="outline">{w.usage} ড্যাশবোর্ডে</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}