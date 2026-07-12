'use client';

import { BookOpen, Search, Eye, Star, FileText, Plus, TrendingUp, HelpCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট নিবন্ধ', value: '২৪৮', change: '১২টি এই সপ্তাহে যোগ', icon: FileText, bg: 'from-sky-500 to-sky-600' },
  { label: 'মোট ভিউ', value: '১২,৫০০', change: 'এই মাসে', icon: Eye, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় রেটিং', value: '৪.৪/৫', change: 'গ্রাহক রেটিং', icon: Star, bg: 'from-orange-500 to-orange-600' },
  { label: 'সেলফ-সার্ভিস', value: '৩৫%', change: 'টিকেট কমেছে', icon: TrendingUp, bg: 'from-purple-500 to-purple-600' },
];

const categories = [
  { name: 'অর্ডার ও ডেলিভারি', articles: 45, views: 3500, icon: '📦' },
  { name: 'পেমেন্ট ও বিলিং', articles: 32, views: 2800, icon: '💳' },
  { name: 'রিটার্ন ও রিফান্ড', articles: 28, views: 2400, icon: '🔄' },
  { name: 'মার্চেন্ট গাইড', articles: 42, views: 1800, icon: '🏪' },
  { name: 'অ্যাকাউন্ট সেটিংস', articles: 25, views: 1200, icon: '⚙️' },
  { name: 'রাইডার গাইড', articles: 35, views: 800, icon: '🚴' },
  { name: 'API ডকুমেন্টেশন', articles: 41, views: 1500, icon: '🔌' },
];

const recentArticles = [
  { title: 'কিভাবে অর্ডার ট্র্যাক করবেন?', category: 'অর্ডার ও ডেলিভারি', views: 1250, rating: 4.8, updated: '২ দিন আগে', helpful: 92 },
  { title: 'COD পেমেন্ট কিভাবে কাজ করে?', category: 'পেমেন্ট ও বিলিং', views: 980, rating: 4.5, updated: '৩ দিন আগে', helpful: 88 },
  { title: 'রিটার্ন প্রসেস ধাপে ধাপে', category: 'রিটার্ন ও রিফান্ড', views: 850, rating: 4.6, updated: '৫ দিন আগে', helpful: 85 },
  { title: 'নতুন মার্চেন্ট রেজিস্ট্রেশন গাইড', category: 'মার্চেন্ট গাইড', views: 720, rating: 4.7, updated: '১ সপ্তাহ আগে', helpful: 80 },
  { title: 'ডেলিভারি চার্জ ক্যালকুলেশন', category: 'অর্ডার ও ডেলিভারি', views: 680, rating: 4.3, updated: '১ সপ্তাহ আগে', helpful: 78 },
  { title: 'অ্যাপ ইনস্টল ও সেটআপ', category: 'অ্যাকাউন্ট সেটিংস', views: 650, rating: 4.4, updated: '২ সপ্তাহ আগে', helpful: 75 },
];

export default function KnowledgeBase() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 p-2.5">
            <BookOpen className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">নলেজ বেস</h2>
            <p className="text-sm text-muted-foreground">সাপোর্ট আর্টিকেল, গাইড ও FAQ পরিচালনা</p>
          </div>
        </div>
        <Button size="sm" className="gap-2 bg-sky-600 hover:bg-sky-700 text-white">
          <Plus size={14} /> নতুন আর্টিকেল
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
          <CardTitle className="text-base">ক্যাটাগরি সমূহ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <div key={cat.name} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors">
                <span className="text-2xl">{cat.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">{cat.articles} আর্টিকেল • {cat.views} ভিউ</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">সাম্প্রতিক আর্টিকেল</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="খুঁজুন..." className="pl-9 h-9 w-56 bg-muted/50" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[380px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">শিরোনাম</TableHead>
                  <TableHead>ক্যাটাগরি</TableHead>
                  <TableHead>ভিউ</TableHead>
                  <TableHead>রেটিং</TableHead>
                  <TableHead>সহায়ক</TableHead>
                  <TableHead>আপডেট</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentArticles.map((article, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6 font-medium">{article.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">{article.category}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{article.views.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-sm">{article.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={article.helpful} className="h-2 w-12 [&>div]:bg-sky-500" />
                        <span className="text-sm">{article.helpful}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{article.updated}</TableCell>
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
    </div>
  );
}