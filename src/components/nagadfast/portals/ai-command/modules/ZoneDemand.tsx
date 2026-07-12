'use client';

import { MapPin, TrendingUp, Users, Package, AlertCircle, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'সক্রিয় জোন', value: '৪২', change: 'সারাদেশে', icon: MapPin, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'হাই-ডিমান্ড জোন', value: '৮', change: 'অতিরিক্ত রিসোর্স প্রয়োজন', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
  { label: 'গড় অর্ডার/জোন', value: '২৯৮', change: 'দৈনিক', icon: Package, bg: 'from-sky-500 to-sky-600' },
  { label: 'কভারেজ', value: '৯৪%', change: 'বাংলাদেশ', icon: TrendingUp, bg: 'from-purple-500 to-purple-600' },
];

const zones = [
  { zone: 'মিরপুর-১০', city: 'ঢাকা', orders: 450, capacity: 100, riders: 25, status: 'স্বাভাবিক' },
  { zone: 'উত্তরা সেক্টর-৭', city: 'ঢাকা', orders: 580, capacity: 125, riders: 30, status: 'চাপ বেশি' },
  { zone: 'গুলশান-২', city: 'ঢাকা', orders: 320, capacity: 85, riders: 18, status: 'স্বাভাবিক' },
  { zone: 'জাতীয় বিশ্ববিদ্যালয়', city: 'ঢাকা', orders: 680, capacity: 95, riders: 20, status: 'সংকট' },
  { zone: 'জিইসি মোড়', city: 'চট্টগ্রাম', orders: 420, capacity: 110, riders: 22, status: 'স্বাভাবিক' },
  { zone: 'সিলেট সদর', city: 'সিলেট', orders: 280, capacity: 75, riders: 15, status: 'স্বাভাবিক' },
  { zone: 'রাজপাড়া', city: 'রাজশাহী', orders: 195, capacity: 60, riders: 12, status: 'স্বাভাবিক' },
  { zone: 'নিউ মার্কেট', city: 'ঢাকা', orders: 610, capacity: 90, riders: 21, status: 'সংকট' },
];

function getStatusStyle(status: string) {
  if (status === 'সংকট') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (status === 'চাপ বেশি') return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
  return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
}

function getCapacityColor(capacity: number) {
  if (capacity >= 100) return '[&>div]:bg-red-500';
  if (capacity >= 80) return '[&>div]:bg-orange-500';
  return '[&>div]:bg-emerald-500';
}

export default function ZoneDemand() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <MapPin className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              জোন ডিমান্ড
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">AI-চালিত জোনভিত্তিক চাহিদা ও সক্ষমতা বিশ্লেষণ</p>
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
          <CardTitle className="text-base">জোন ওভারভিউ</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">জোন</TableHead>
                  <TableHead>শহর</TableHead>
                  <TableHead className="text-right">অর্ডার</TableHead>
                  <TableHead>সক্ষমতা</TableHead>
                  <TableHead>রাইডার</TableHead>
                  <TableHead className="pr-6">স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {zones.map((z) => (
                  <TableRow key={z.zone}>
                    <TableCell className="pl-6 font-medium">{z.zone}</TableCell>
                    <TableCell className="text-muted-foreground">{z.city}</TableCell>
                    <TableCell className="text-right font-mono">{z.orders}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={z.capacity} className={`h-2 w-16 ${getCapacityColor(z.capacity)}`} />
                        <span className={`text-sm font-medium ${z.capacity >= 100 ? 'text-red-600 dark:text-red-400' : z.capacity >= 80 ? 'text-orange-600 dark:text-orange-400' : ''}`}>
                          {z.capacity}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users size={12} className="text-muted-foreground" />
                        <span className="text-sm">{z.riders}</span>
                      </div>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Badge variant="secondary" className={getStatusStyle(z.status)}>{z.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Brain size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI জোন ডিমান্ড অ্যানালাইসিস সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">প্রতি 15 মিনিটে জোন ক্যাপাসিটি আপডেট হচ্ছে। স্বয়ংক্রিয় রাইডার রিঅ্যালোকেশন প্রস্তাব দেওয়া হচ্ছে।</p>
        </div>
      </div>
    </div>
  );
}