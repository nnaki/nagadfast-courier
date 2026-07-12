'use client';

import { Trophy, Medal, Target, TrendingUp, Crown, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const kpis = [
  { label: 'আপনার র‍্যাংক', value: '#৫', change: '৩ ধাপ উপরে', icon: Trophy, bg: 'from-green-500 to-green-600' },
  { label: 'এই সপ্তাহের ডেলিভারি', value: '১২৪', change: 'টপ ১০%', icon: Target, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় রেটিং', value: '৪.৮/৫', change: 'সেরা ৫ এ', icon: Award, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'র‍্যাংক পয়েন্ট', value: '২,৪৫০', change: '+১৮০ এই সপ্তাহে', icon: TrendingUp, bg: 'from-sky-500 to-sky-600' },
];

const topRiders = [
  { rank: 1, name: 'করিম হাওলাদার', deliveries: 182, rating: '৪.৯', points: '৩,২১০', color: '#F59E0B' },
  { rank: 2, name: 'সোহেল রানা', deliveries: 168, rating: '৪.৮', points: '২,৯৮০', color: '#94A3B8' },
  { rank: 3, name: 'রফিকুল ইসলাম', deliveries: 155, rating: '৪.৮', points: '২,৭৪০', color: '#D97706' },
  { rank: 4, name: 'মাসুদ পারভেজ', deliveries: 148, rating: '৪.৭', points: '২,৫৯০', color: '#64748B' },
  { rank: 5, name: 'তানভীর আহমেদ', deliveries: 142, rating: '৪.৮', points: '২,৪৫০', color: '#16A34A' },
  { rank: 6, name: 'জাহিদ হাসান', deliveries: 135, rating: '৪.৭', points: '২,৩১০', color: '#64748B' },
  { rank: 7, name: 'ইমরান হোসেন', deliveries: 128, rating: '৪.৬', points: '২,১৮০', color: '#64748B' },
  { rank: 8, name: 'রাকিব হাসান', deliveries: 122, rating: '৪.৫', points: '২,০৫০', color: '#64748B' },
  { rank: 9, name: 'ফারুক আহমেদ', deliveries: 118, rating: '৪.৫', points: '১,৯৪০', color: '#64748B' },
  { rank: 10, name: 'হাসিবুল ইসলাম', deliveries: 110, rating: '৪.৪', points: '১,৮৩০', color: '#64748B' },
];

export default function Leaderboard() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">লিডারবোর্ড</h1>
        <p className="text-sm text-muted-foreground mt-1">সেরা রাইডারদের র‍্যাংকিং</p>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Crown size={18} className="text-amber-500" />শীর্ষ রাইডার — এই সপ্তাহে
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Tabs defaultValue="weekly">
            <div className="px-6 pb-3">
              <TabsList className="h-9">
                <TabsTrigger value="weekly" className="text-xs">সাপ্তাহিক</TabsTrigger>
                <TabsTrigger value="monthly" className="text-xs">মাসিক</TabsTrigger>
              </TabsList>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <div className="space-y-2 px-6">
                {topRiders.map((r) => {
                  const isMe = r.rank === 5;
                  return (
                    <div
                      key={r.rank}
                      className={`flex items-center gap-4 p-3 rounded-lg ${isMe ? 'border-2 border-green-500 bg-green-50 dark:bg-green-900/10' : 'border bg-muted/30'}`}
                    >
                      <div className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${r.rank <= 3 ? 'text-white' : 'text-muted-foreground bg-muted'}`}
                        style={r.rank <= 3 ? { backgroundColor: r.color } : {}}
                      >
                        {r.rank}
                      </div>
                      <Avatar className="size-9">
                        <AvatarFallback className="text-xs font-semibold text-white" style={{ backgroundColor: r.color }}>
                          {r.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm flex items-center gap-2">
                          {r.name}
                          {isMe && <Badge className="text-[10px] bg-green-600">আপনি</Badge>}
                        </p>
                        <p className="text-xs text-muted-foreground">{r.deliveries} ডেলিভারি • ⭐ {r.rating}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">{r.points}</p>
                        <p className="text-[10px] text-muted-foreground">পয়েন্ট</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}