'use client';

import { UserPlus, Briefcase, Clock, CheckCircle2, Filter, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'ওপেন পজিশন', value: '১৮', change: '৫টি জরুরি', icon: Briefcase, bg: 'from-pink-500 to-pink-600' },
  { label: 'সক্রিয় অ্যাপ্লিকেন্ট', value: '২৪৫', change: 'এই সপ্তাহে ৩২ জন নতুন', icon: UserPlus, bg: 'from-sky-500 to-sky-600' },
  { label: 'ইন্টারভিউ পেন্ডিং', value: '২৮', change: 'আজ ৫টি শিডিউল', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'এই মাসে নিয়োগ', value: '১২', change: '৭৫% টার্গেট', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
];

const jobPostings = [
  { title: 'সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার', department: 'IT', type: 'ফুল-টাইম', location: 'ঢাকা', applicants: 48, posted: '১ জুলাই ২০২৫', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', urgency: 'উচ্চ' },
  { title: 'অপারেশনস ম্যানেজার', department: 'অপারেশনস', type: 'ফুল-টাইম', location: 'চট্টগ্রাম', applicants: 22, posted: '৩ জুলাই ২০২৫', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', urgency: 'উচ্চ' },
  { title: 'হাব সুপারভাইজার', department: 'লজিস্টিক্স', type: 'ফুল-টাইম', location: 'ঢাকা', applicants: 35, posted: '৫ জুলাই ২০২৫', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', urgency: 'মাঝারি' },
  { title: 'ফিল্ড রাইডার', department: 'ডেলিভারি', type: 'ফুল-টাইম', location: 'রাজশাহী', applicants: 86, posted: '৮ জুলাই ২০২৫', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', urgency: 'উচ্চ' },
  { title: 'কাস্টমার সার্ভিস এজেন্ট', department: 'সাপোর্ট', type: 'ফুল-টাইম', location: 'ঢাকা', applicants: 54, posted: '১০ জুলাই ২০২৫', status: 'সক্রিয়', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', urgency: 'মাঝারি' },
  { title: 'মার্কেটিং এক্সিকিউটিভ', department: 'মার্কেটিং', type: 'ফুল-টাইম', location: 'ঢাকা', applicants: 30, posted: '১২ জুলাই ২০২৫', status: 'পর্যালোচনায়', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', urgency: 'নিম্ন' },
];

const pipelineStages = [
  { stage: 'আবেদন', count: 245, color: 'bg-sky-500' },
  { stage: 'স্ক্রিনিং', count: 82, color: 'bg-violet-500' },
  { stage: 'প্রাথমিক ইন্টারভিউ', count: 45, color: 'bg-amber-500' },
  { stage: 'চূড়ান্ত ইন্টারভিউ', count: 28, color: 'bg-pink-500' },
  { stage: 'অফার', count: 14, color: 'bg-emerald-500' },
];

export default function Recruitment() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">রিক্রুটমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">চাকরির পোস্টিং, আবেদন ও নিয়োগ প্রক্রিয়া</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Filter size={14} />
            ফিল্টার
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus size={14} />
            নতুন পোস্টিং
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
          <CardTitle className="text-base">নিয়োগ পাইপলাইন</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {pipelineStages.map((stage) => (
              <div key={stage.stage} className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <div className={`size-3 rounded-full ${stage.color}`} />
                  <span className="text-sm font-medium">{stage.stage}</span>
                </div>
                <p className="text-2xl font-bold">{stage.count}</p>
                <Progress value={(stage.count / 245) * 100} className={`h-1.5 ${stage.color.replace('bg-', 'bg-')}`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">চাকরির পোস্টিং</CardTitle>
            <Input placeholder="পোস্টিং খুঁজুন..." className="w-48 h-9" />
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">পদবি</TableHead>
                  <TableHead>বিভাগ</TableHead>
                  <TableHead className="hidden md:table-cell">ধরন</TableHead>
                  <TableHead className="hidden lg:table-cell">অবস্থান</TableHead>
                  <TableHead>আবেদনকারী</TableHead>
                  <TableHead>জরুরি</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobPostings.map((job, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6 font-medium">{job.title}</TableCell>
                    <TableCell className="text-sm">{job.department}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="outline">{job.type}</Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{job.location}</TableCell>
                    <TableCell className="font-mono text-sm">{job.applicants} জন</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={job.urgency === 'উচ্চ' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : job.urgency === 'মাঝারি' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400'}>
                        {job.urgency}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={job.statusColor}>{job.status}</Badge>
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