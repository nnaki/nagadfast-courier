'use client';

import { Target, UserPlus, PhoneCall, Clock, TrendingUp, Filter, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'মোট লিড', value: '৩৪২', change: 'এই মাসে ৮৫ জন নতুন', icon: Target, bg: 'from-amber-500 to-amber-600' },
  { label: 'ফলো-আপ পেন্ডিং', value: '৪৮', change: 'আজ ১২টি ডিউ', icon: Clock, bg: 'from-red-500 to-red-600' },
  { label: 'রূপান্তর হার', value: '২৮%', change: 'গত মাসে ২৪%', icon: TrendingUp, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আজকে নতুন', value: '৮', change: 'ওয়েবসাইট থেকে ৫', icon: UserPlus, bg: 'from-sky-500 to-sky-600' },
];

const leads = [
  { name: 'আহমেদ টেলিকম', contact: '০১৭১২-৩৪৫৬৭৮', source: 'ওয়েবসাইট', value: '৳৪৫,০০০/মাস', score: 92, stage: 'প্রস্তাব', stageColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400', assigned: 'ফারহানা', lastContact: 'আজ' },
  { name: 'ফ্যাশন হাউজ ঢাকা', contact: '০১৮১৫-২৩৪৫৬৭', source: 'রেফারেল', value: '৳৬২,০০০/মাস', score: 88, stage: 'নেগোশিয়েশন', stageColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', assigned: 'করিম', lastContact: 'গতকাল' },
  { name: 'টেক সলিউশন্স বিডি', contact: '০১৬১৮-৪৫৬৭৮৯', source: 'কল সেন্টার', value: '৳২৮,০০০/মাস', score: 75, stage: 'যোগাযোগ', stageColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400', assigned: 'সাবরিনা', lastContact: '২ দিন আগে' },
  { name: 'গ্রিন শপ ২৪', contact: '০১৯১২-৫৬৭৮৯০', source: 'ফেসবুক অ্যাড', value: '৳১৮,০০০/মাস', score: 65, stage: 'যোগাযোগ', stageColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400', assigned: 'ফারহানা', lastContact: '৩ দিন আগে' },
  { name: 'বুক পয়েন্ট বিডি', contact: '০১৫১১-৬৭৮৯০১', source: 'ওয়েবসাইট', value: '৳৫৫,০০০/মাস', score: 82, stage: 'কোয়ালিফাইড', stageColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', assigned: 'করিম', lastContact: 'আজ' },
  { name: 'বিউটি ওয়ার্ল্ড', contact: '০১৭১৩-৭৮৯০১২', source: 'রেফারেল', value: '৳৩২,০০০/মাস', score: 58, stage: 'নতুন', stageColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400', assigned: 'সাবরিনা', lastContact: '১ দিন আগে' },
  { name: 'ইলেকট্রনিক্স হাব', contact: '০১৮১৪-৮৯০১২৩', source: 'কল সেন্টার', value: '৳৭৮,০০০/মাস', score: 95, stage: 'ক্লোজ উইন', stageColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', assigned: 'ফারহানা', lastContact: 'আজ' },
  { name: 'ফুড কর্নার', contact: '০১৬১৫-৯০১২৩৪', source: 'ফেসবুক অ্যাড', value: '৳১৫,০০০/মাস', score: 42, stage: 'নতুন', stageColor: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400', assigned: 'করিম', lastContact: '৫ দিন আগে' },
];

const pipelineStages = [
  { stage: 'নতুন', count: 45, color: 'bg-gray-500' },
  { stage: 'যোগাযোগ', count: 82, color: 'bg-violet-500' },
  { stage: 'কোয়ালিফাইড', count: 55, color: 'bg-emerald-500' },
  { stage: 'প্রস্তাব', count: 38, color: 'bg-sky-500' },
  { stage: 'নেগোশিয়েশন', count: 28, color: 'bg-amber-500' },
  { stage: 'ক্লোজ উইন', count: 96, color: 'bg-emerald-600' },
];

export default function LeadManagement() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">লিড ম্যানেজমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">সম্ভাব্য মার্চেন্ট লিড ট্র্যাকিং ও পাইপলাইন</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            নতুন লিড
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

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সেলস পাইপলাইন</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pipelineStages.map((stage) => (
              <div key={stage.stage} className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <div className={`size-3 rounded-full ${stage.color}`} />
                  <span className="text-sm font-medium">{stage.stage}</span>
                </div>
                <p className="text-2xl font-bold">{stage.count}</p>
                <Progress value={(stage.count / 342) * 100} className="h-1.5" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">লিড তালিকা</CardTitle>
            <Input placeholder="লিড খুঁজুন..." className="w-48 h-9" />
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">নাম</TableHead>
                  <TableHead className="hidden md:table-cell">সোর্স</TableHead>
                  <TableHead>মূল্য</TableHead>
                  <TableHead className="hidden lg:table-cell">স্কোর</TableHead>
                  <TableHead>স্টেজ</TableHead>
                  <TableHead className="hidden md:table-cell">দায়িত্বে</TableHead>
                  <TableHead>শেষ যোগাযোগ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6">
                      <div>
                        <p className="font-medium">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">{lead.contact}</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{lead.source}</TableCell>
                    <TableCell className="font-mono text-sm font-medium">{lead.value}</TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        <Progress value={lead.score} className="h-1.5 w-12" />
                        <span className="text-xs font-mono">{lead.score}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={lead.stageColor}>{lead.stage}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{lead.assigned}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{lead.lastContact}</TableCell>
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