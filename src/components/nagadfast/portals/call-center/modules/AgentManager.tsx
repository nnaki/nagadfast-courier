'use client';

import { Users, Headphones, Star, Clock, PhoneCall, Award, TrendingUp, UserPlus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট এজেন্ট', value: '৮৫', change: '৬৫ অনলাইন', icon: Users, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় CSAT', value: '৪.৩/৫', change: '↑ ০.২ গত মাসের চেয়ে', icon: Star, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় হ্যান্ডেল টাইম', value: '৪.২ মি.', change: 'লক্ষ্য: ৩.৫ মি.', icon: Clock, bg: 'from-orange-500 to-orange-600' },
  { label: 'আজ নিয়োগ', value: '৫', change: 'এই সপ্তাহে ১২', icon: UserPlus, bg: 'from-purple-500 to-purple-600' },
];

const agents = [
  { id: 'AG-০১', name: 'ফারিহা আক্তার', role: 'সিনিয়র এজেন্ট', status: 'অনলাইন', calls: 45, csat: 4.7, aht: '৩.৫ মি.', skills: 'বাংলা, ইংরেজি', shift: 'সকাল (৯-৫)' },
  { id: 'AG-০২', name: 'সাদিয়া ইসলাম', role: 'সিনিয়র এজেন্ট', status: 'ব্যস্ত', calls: 42, csat: 4.5, aht: '৩.৮ মি.', skills: 'বাংলা, ইংরেজি', shift: 'সকাল (৯-৫)' },
  { id: 'AG-০৩', name: 'আরিফ রহমান', role: 'এজেন্ট', status: 'অনলাইন', calls: 38, csat: 4.6, aht: '৪.০ মি.', skills: 'বাংলা', shift: 'সকাল (৯-৫)' },
  { id: 'AG-০৪', name: 'তানভীর ইসলাম', role: 'এজেন্ট', status: 'অফলাইন', calls: 35, csat: 4.2, aht: '৪.৫ মি.', skills: 'বাংলা', shift: 'বিকাল (২-১০)' },
  { id: 'AG-০৫', name: 'রুবিনা আক্তার', role: 'টিম লিডার', status: 'অনলাইন', calls: 28, csat: 4.8, aht: '৩.২ মি.', skills: 'বাংলা, ইংরেজি', shift: 'সকাল (৯-৫)' },
  { id: 'AG-০৬', name: 'কামরুল হাসান', role: 'এজেন্ট', status: 'বিরতিতে', calls: 32, csat: 4.1, aht: '৪.৮ মি.', skills: 'বাংলা', shift: 'সকাল (৯-৫)' },
  { id: 'AG-০৭', name: 'জাহিদ আহমেদ', role: 'নতুন এজেন্ট', status: 'প্রশিক্ষণে', calls: 12, csat: 3.8, aht: '৫.৫ মি.', skills: 'বাংলা', shift: 'সকাল (৯-৫)' },
];

function getStatusStyle(status: string) {
  switch (status) {
    case 'অনলাইন': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'ব্যস্ত': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
    case 'অফলাইন': return 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
    case 'বিরতিতে': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'প্রশিক্ষণে': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
    default: return '';
  }
}

export default function AgentManager() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 p-2.5">
            <Users className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">এজেন্ট ম্যানেজার</h2>
            <p className="text-sm text-muted-foreground">কল সেন্টার এজেন্ট পরিচালনা ও পারফরম্যান্স ট্র্যাকিং</p>
          </div>
        </div>
        <Button size="sm" className="gap-2 bg-sky-600 hover:bg-sky-700 text-white">
          <UserPlus size={14} /> এজেন্ট যোগ করুন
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
          <CardTitle className="text-base">এজেন্ট তালিকা</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[460px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">আইডি</TableHead>
                  <TableHead>নাম</TableHead>
                  <TableHead>পদ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead>কল</TableHead>
                  <TableHead>CSAT</TableHead>
                  <TableHead>AHT</TableHead>
                  <TableHead>শিফট</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.id}>
                    <TableCell className="pl-6 font-mono text-sm">{agent.id}</TableCell>
                    <TableCell className="font-medium">{agent.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{agent.role}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getStatusStyle(agent.status)}>{agent.status}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{agent.calls}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium">{agent.csat}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{agent.aht}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{agent.shift}</TableCell>
                    <TableCell className="pr-6">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">প্রোফাইল</Button>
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