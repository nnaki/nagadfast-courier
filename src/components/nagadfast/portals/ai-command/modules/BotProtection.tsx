'use client';

import { Shield, Bot, Ban, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'বট অনুরোধ ব্লক', value: '২৪,৫০০', change: 'আজকে', icon: Bot, bg: 'from-red-500 to-red-600' },
  { label: 'সন্দেহজনক লগইন', value: '১৮৫', change: 'গত ২৪ ঘণ্টা', icon: AlertTriangle, bg: 'from-orange-500 to-orange-600' },
  { label: 'ব্লক রেট', value: '৯৯.২%', change: 'ফলস পজিটিভ: ০.১%', icon: Shield, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'রিয়েল ইউজার', value: '৯৫.৮%', change: 'বৈধ ট্রাফিক', icon: CheckCircle, bg: 'from-purple-500 to-purple-600' },
];

const threats = [
  { id: 'T-৮৮৩৪', type: 'ক্রেডেনশিয়াল স্টাফিং', ip: '১৯২.১৬৮.x.x', location: 'রাশিয়া', attempts: 1250, status: 'ব্লক', severity: 'সর্বোচ্চ' },
  { id: 'T-৮৮৩৩', type: 'DDoS অ্যাটাক', ip: '১০.০.x.x', location: 'অজানা', attempts: 50000, status: 'মিটিগেট', severity: 'সর্বোচ্চ' },
  { id: 'T-৮৮৩২', type: 'স্ক্র্যাপিং', ip: '১৭২.১৬.x.x', location: 'ভারত', attempts: 850, status: 'ব্লক', severity: 'উচ্চ' },
  { id: 'T-৮৮৩১', type: 'ফেক রেজিস্ট্রেশন', ip: '২০৩.x.x.x', location: 'মায়ানমার', attempts: 320, status: 'ব্লক', severity: 'উচ্চ' },
  { id: 'T-৮৮৩০', type: 'API এবিউজ', ip: '৪৫.x.x.x', location: 'চীন', attempts: 1500, status: 'রেট লিমিট', severity: 'মাঝারি' },
  { id: 'T-৮৮২৯', type: 'ব্রুট ফোর্স', ip: '১৮৫.x.x.x', location: 'ব্রাজিল', attempts: 210, status: 'ব্লক', severity: 'মাঝারি' },
];

function getSeverityStyle(severity: string) {
  if (severity === 'সর্বোচ্চ') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (severity === 'উচ্চ') return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
  return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
}

function getStatusStyle(status: string) {
  if (status === 'ব্লক') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
  if (status === 'মিটিগেট') return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
  return 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400';
}

export default function BotProtection() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-2.5">
            <Shield className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              বট প্রোটেকশন
              <Badge className="bg-purple-600 hover:bg-purple-700 text-white">AI</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">AI-চালিত বট ও সাইবার হুমকি প্রতিরোধ</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Activity size={14} /> লাইভ ফিড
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
          <CardTitle className="text-base flex items-center gap-2">
            <AlertTriangle size={16} className="text-red-500" />
            সাম্প্রতিক হুমকি
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[420px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">আইডি</TableHead>
                  <TableHead>ধরন</TableHead>
                  <TableHead>IP</TableHead>
                  <TableHead>অবস্থান</TableHead>
                  <TableHead>অনুরোধ</TableHead>
                  <TableHead>তীব্রতা</TableHead>
                  <TableHead className="pr-6">স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {threats.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="pl-6 font-mono text-sm">{t.id}</TableCell>
                    <TableCell className="font-medium">{t.type}</TableCell>
                    <TableCell className="font-mono text-sm">{t.ip}</TableCell>
                    <TableCell>{t.location}</TableCell>
                    <TableCell className="font-mono text-sm">{t.attempts.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={getSeverityStyle(t.severity)}>{t.severity}</Badge>
                    </TableCell>
                    <TableCell className="pr-6">
                      <Badge variant="secondary" className={getStatusStyle(t.status)}>{t.status}</Badge>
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
          <Shield size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI বট প্রোটেকশন সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">রিয়েল-টাইম ট্রাফিক বিশ্লেষণ, বিহেভিয়রাল ফিঙ্গারপ্রিন্টিং, এবং CAPTCHA-ফ্রি বট ডিটেকশন চালু আছে।</p>
        </div>
      </div>
    </div>
  );
}