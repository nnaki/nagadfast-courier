'use client';

import { Users, UserPlus, Shield, Clock, Search, MoreHorizontal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const kpis = [
  { label: 'মোট সদস্য', value: '১২', change: '+২ এই মাসে', icon: Users, bg: 'from-orange-500 to-orange-600' },
  { label: 'সক্রিয়', value: '৯', change: 'অনলাইন', icon: UserPlus, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'অ্যাডমিন', value: '৩', change: 'পূর্ণ অ্যাক্সেস', icon: Shield, bg: 'from-amber-500 to-amber-600' },
  { label: 'ইনভাইট পেন্ডিং', value: '২', change: 'অপেক্ষমান', icon: Clock, bg: 'from-sky-500 to-sky-600' },
];

const teamMembers = [
  { name: 'রাকিব হাসান', email: 'rakib@store.com', role: 'অ্যাডমিন', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', color: '#F26522' },
  { name: 'সাদিয়া আক্তার', email: 'sadia@store.com', role: 'অর্ডার ম্যানেজার', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', color: '#EC4899' },
  { name: 'মাহমুদুল হক', email: 'mahmud@store.com', role: 'ফুলফিলমেন্ট', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', color: '#16A34A' },
  { name: 'নুসরাত জাহান', email: 'nusrat@store.com', role: 'অ্যাডমিন', status: 'বিদায়ে', statusColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400', color: '#0891B2' },
  { name: 'তৌহিদুল ইসলাম', email: 'touhid@store.com', role: 'কুরিয়ার কোঅর্ডিনেটর', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', color: '#D97706' },
  { name: 'আফরিন সুলতানা', email: 'afrin@store.com', role: 'মার্কেটিং', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', color: '#8B5CF6' },
  { name: 'ফারুক আহমেদ', email: 'faruk@store.com', role: 'অ্যাডমিন', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', color: '#EF4444' },
  { name: 'সামিয়া রহমান', email: 'samia@store.com', role: 'কাস্টমার সাপোর্ট', status: 'ইনভাইট পেন্ডিং', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', color: '#64748B' },
];

export default function TeamManagement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">টিম ম্যানেজমেন্ট</h1>
          <p className="text-sm text-muted-foreground mt-1">টিম সদস্য পরিচালনা ও ভূমিকা নির্ধারণ</p>
        </div>
        <Button size="sm"><UserPlus size={16} className="mr-1.5" />সদস্য যোগ করুন</Button>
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base">সদস্য তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input placeholder="নাম বা ইমেইল খুঁজুন..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">সদস্য</TableHead>
                  <TableHead className="hidden sm:table-cell">ইমেইল</TableHead>
                  <TableHead>ভূমিকা</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teamMembers.map((m) => (
                  <TableRow key={m.email}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback className="text-xs font-semibold text-white" style={{ backgroundColor: m.color }}>
                            {m.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{m.name}</p>
                          <p className="text-xs text-muted-foreground sm:hidden">{m.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{m.email}</TableCell>
                    <TableCell><Badge variant="outline">{m.role}</Badge></TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={m.statusColor}>{m.status}</Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal size={14} /></Button>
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