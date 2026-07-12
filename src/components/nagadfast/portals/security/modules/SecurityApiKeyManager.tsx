'use client';

import { Key, Eye, EyeOff, Copy, Plus, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'মোট API কী', value: '১৮৫', change: '১২টি এই মাসে তৈরি', icon: Key, bg: 'from-red-500 to-red-600' },
  { label: 'সক্রিয় কী', value: '১৫৬', change: '৮৪.৩% সক্রিয় হার', icon: Key, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'এক্সপায়ারিং', value: '৫', change: '৭ দিনের মধ্যে এক্সপায়ার', icon: RefreshCw, bg: 'from-amber-500 to-amber-600' },
  { label: 'ব্লক করা কী', value: '৮', change: 'সন্দেহজনক অ্যাক্টিভিটি', icon: EyeOff, bg: 'from-sky-500 to-sky-600' },
];

const apiKeys = [
  { name: 'নগদফাস্ট প্রোডাকশন', key: 'nf_live_a1b2c3d4e5f6...x8y9', env: 'প্রোডাকশন', status: 'সক্রিয়', calls: '২.৪M', lastUsed: '১ মিনিট আগে', rateLimit: '১০০০/মি' },
  { name: 'মার্চেন্ট পোর্টাল API', key: 'nf_live_g7h8i9j0k1l2...m3n4', env: 'প্রোডাকশন', status: 'সক্রিয়', calls: '৮.৯L', lastUsed: '৫ মিনিট আগে', rateLimit: '৫০০/মি' },
  { name: 'রাইডার অ্যাপ API', key: 'nf_live_o5p6q7r8s9t0...u1v2', env: 'প্রোডাকশন', status: 'সক্রিয়', calls: '১৫.২L', lastUsed: '২ মিনিট আগে', rateLimit: '২০০০/মি' },
  { name: 'স্যান্ডবক্স টেস্টিং', key: 'nf_test_w3x4y5z6a7b8...c9d0', env: 'স্যান্ডবক্স', status: 'সক্রিয়', calls: '৪৫K', lastUsed: '১ ঘণ্টা আগে', rateLimit: '১০০/মি' },
  { name: 'পুরনো মার্চেন্ট API', key: 'nf_live_e1f2g3h4i5j6...k7l8', env: 'প্রোডাকশন', status: 'এক্সপায়ার্ড', calls: '১.২L', lastUsed: '৩০ দিন আগে', rateLimit: '—' },
  { name: 'সন্দেহজনক থার্ড-পার্টি', key: 'nf_live_m9n0o1p2q3r4...s5t6', env: 'প্রোডাকশন', status: 'ব্লক', calls: '০', lastUsed: '—', rateLimit: '—' },
];

const envBadgeClass = (env: string) => {
  if (env === 'প্রোডাকশন') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
  return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
};

export default function SecurityApiKeyManager() {
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});

  const toggleKey = (name: string) => {
    setShowKeys((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="API কী ম্যানেজমেন্ট"
        description="সিকিউরিটি পোর্টাল — সকল API কী পর্যবেক্ষণ ও নিয়ন্ত্রণ"
        action={{ label: 'নতুন API কী', icon: Plus, onClick: () => {} }}
      />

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
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">সকল API কী</CardTitle>
            <Input placeholder="কী খুঁজুন..." className="max-w-xs h-8 text-sm" />
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">নাম</TableHead>
                <TableHead>API কী</TableHead>
                <TableHead>এনভায়রনমেন্ট</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>কল</TableHead>
                <TableHead>রেট লিমিট</TableHead>
                <TableHead>শেষ ব্যবহার</TableHead>
                <TableHead className="pr-6">টগল</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiKeys.map((k) => (
                <TableRow key={k.name}>
                  <TableCell className="pl-6 font-medium">{k.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <code className="text-xs bg-muted px-2 py-1 rounded font-mono max-w-[160px] truncate">
                        {showKeys[k.name] ? k.key : '••••••••••••'}
                      </code>
                      <Button variant="ghost" size="icon" className="size-7 shrink-0" onClick={() => toggleKey(k.name)}>
                        {showKeys[k.name] ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="size-7 shrink-0" onClick={() => {}}>
                        <Copy className="size-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="secondary" className={envBadgeClass(k.env)}>{k.env}</Badge></TableCell>
                  <TableCell><StatusBadge status={k.status} /></TableCell>
                  <TableCell className="font-mono text-xs">{k.calls}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{k.rateLimit}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{k.lastUsed}</TableCell>
                  <TableCell className="pr-6">
                    <Switch defaultChecked={k.status === 'সক্রিয়'} disabled={k.status === 'ব্লক'} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}