'use client';

import { Sparkles, Lightbulb, ThumbsUp, ThumbsDown, RefreshCw, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const kpis = [
  { label: 'মোট রিকমেন্ডেশন', value: '৩,৪২০', change: 'আজকে জেনারেট', icon: Sparkles, bg: 'from-purple-500 to-purple-600' },
  { label: 'গ্রহণ হার', value: '৭৪%', change: 'মার্চেন্ট দ্বারা', icon: ThumbsUp, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রেভিনিউ ইমপ্যাক্ট', value: '৳১৮ লক্ষ', change: 'এই মাসে', icon: Zap, bg: 'from-orange-500 to-orange-600' },
  { label: 'সক্রিয় ক্যাম্পেইন', value: '২৩', change: 'চলমান', icon: Lightbulb, bg: 'from-sky-500 to-sky-600' },
];

const recommendations = [
  { id: 'REC-০১', target: 'ফ্যাশন হাব লিমিটেড', type: 'প্রাইসিং', suggestion: 'ডেলিভারি চার্জ ৳৪০→৳৩৫ করুন — অর্ডার ১৫% বাড়তে পারে', impact: '৳২.৫ লক্ষ/মাস', confidence: 92, applied: false },
  { id: 'REC-০২', target: 'টেকশপ বিডি', type: 'রুটিং', suggestion: 'ঢাকা→চট্টগ্রাম এক্সপ্রেস লাইন যোগ করুন — ডেলিভারি টাইম ৪০% কমবে', impact: '৳৫ লক্ষ/মাস', confidence: 88, applied: true },
  { id: 'REC-০৩', target: 'গ্রিন মার্ট', type: 'প্রমোশন', suggestion: 'রবিবার ফ্রি ডেলিভারি অফার — নতুন গ্রাহক ২০% বাড়বে', impact: '৳১.৮ লক্ষ/মাস', confidence: 85, applied: false },
  { id: 'REC-০৪', target: 'ফুড কোর্ট এক্সপ্রেস', type: 'অপারেশন', suggestion: 'সকাল ৬-৮ টায় অতিরিক্ত রাইডার স্টাফিং — ব্রেকফাস্ট অর্ডার পিক', impact: '৳৯০ হাজার/মাস', confidence: 81, applied: false },
  { id: 'REC-০৫', target: 'বইফেরি ডটকম', type: 'প্যাকেজিং', suggestion: 'কাস্টম ব্রান্ডেড প্যাকেজিং — গ্রাহক রিটেনশন ২৫% বাড়বে', impact: '৳৩.২ লক্ষ/মাস', confidence: 78, applied: true },
];

export default function AIRecommendation() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Lightbulb className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              AI রিকমেন্ডেশন
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">মার্চেন্টদের জন্য বুদ্ধিমান ব্যবসায়িক পরামর্শ</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <RefreshCw size={14} /> রিফ্রেশ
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
          <CardTitle className="text-base">সাম্প্রতিক রিকমেন্ডেশন</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">আইডি</TableHead>
                  <TableHead>মার্চেন্ট</TableHead>
                  <TableHead>ধরন</TableHead>
                  <TableHead className="max-w-[280px]">পরামর্শ</TableHead>
                  <TableHead>ইমপ্যাক্ট</TableHead>
                  <TableHead>কনফিডেন্স</TableHead>
                  <TableHead className="pr-6">অ্যাকশন</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recommendations.map((rec) => (
                  <TableRow key={rec.id}>
                    <TableCell className="pl-6 font-mono text-sm">{rec.id}</TableCell>
                    <TableCell className="font-medium">{rec.target}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">{rec.type}</Badge>
                    </TableCell>
                    <TableCell className="text-sm max-w-[280px]">{rec.suggestion}</TableCell>
                    <TableCell className="font-semibold text-emerald-600 dark:text-emerald-400 text-sm">{rec.impact}</TableCell>
                    <TableCell className="font-mono text-sm">{rec.confidence}%</TableCell>
                    <TableCell className="pr-6">
                      {rec.applied ? (
                        <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 gap-1">
                          <ThumbsUp size={12} /> প্রয়োগ
                        </Badge>
                      ) : (
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                          <ThumbsDown size={12} /> বাদ দিন
                        </Button>
                      )}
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
          <Sparkles size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI রিকমেন্ডেশন ইঞ্জিন সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">সহযোগী ফিল্টারিং মডেল ব্যবহার করে ব্যক্তিগত পরামর্শ তৈরি হচ্ছে। গড় ইমপ্লিমেন্টেশন রেট 74%।</p>
        </div>
      </div>
    </div>
  );
}