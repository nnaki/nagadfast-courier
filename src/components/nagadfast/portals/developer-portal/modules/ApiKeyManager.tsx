'use client';

import { Key, Eye, EyeOff, Copy, Plus, RefreshCw, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'মোট API কী', value: '১৪৫', change: '৩২ ডেভেলপারের মালিকানায়', icon: Key, bg: 'from-gray-600 to-gray-700' },
  { label: 'সক্রিয় কী', value: '১২৮', change: '৮৮.৩% সক্রিয় হার', icon: Key, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আজকের কল', value: '১.২M', change: 'গড় ৪২ms রেসপন্স', icon: RefreshCw, bg: 'from-amber-500 to-amber-600' },
  { label: 'এক্সপায়ারিং', value: '৮', change: '৩০ দিনের মধ্যে', icon: Key, bg: 'from-sky-500 to-sky-600' },
];

const apiKeys = [
  { name: 'বিক্রয় ডট কম', key: 'nf_dev_a1x2y3z4...m9n0', env: 'প্রোডাকশন', status: 'সক্রিয়', calls: '৩.৪L/দিন', rateLimit: '৫০০০/মি', created: '২০২৪-০৬-১৫' },
  { name: 'দারাজ বিডি', key: 'nf_dev_b2c3d4e5...n0o1', env: 'প্রোডাকশন', status: 'সক্রিয়', calls: '৮.৯L/দিন', rateLimit: '১০০০০/মি', created: '২০২৪-০৩-১০' },
  { name: 'আকিজ টেস্টিং', key: 'nf_test_c3d4e5f6...o1p2', env: 'স্যান্ডবক্স', status: 'সক্রিয়', calls: '১.২K/দিন', rateLimit: '১০০/মি', created: '২০২৪-১২-০১' },
  { name: 'পাঠাও ইন্টিগ্রেশন', key: 'nf_dev_d4e5f6g7...p2q3', env: 'প্রোডাকশন', status: 'সক্রিয়', calls: '২.১L/দিন', rateLimit: '৫০০০/মি', created: '২০২৪-০৮-২০' },
  { name: 'পুরনো পার্টনার', key: 'nf_dev_e5f6g7h8...q3r4', env: 'প্রোডাকশন', status: 'এক্সপায়ার্ড', calls: '০', rateLimit: '—', created: '২০২৩-০১-১৫' },
  { name: 'নতুন ডেভ অ্যাকাউন্ট', key: 'nf_test_f6g7h8i9...r4s5', env: 'স্যান্ডবক্স', status: 'পেন্ডিং', calls: '০', rateLimit: '—', created: '২০২৪-১২-১৫' },
];

const envBadgeClass = (env: string) => {
  if (env === 'প্রোডাকশন') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
  return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
};

export default function ApiKeyManager() {
  const [search, setSearch] = useState('');
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const filtered = apiKeys.filter((k) => k.name.includes(search) || k.key.includes(search));

  const toggleKey = (name: string) => {
    setShowKeys((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="API কী ম্যানেজমেন্ট"
        description="ডেভেলপার পোর্টাল — আপনার API কী পরিচালনা করুন"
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <CardTitle className="text-base">আপনার API কী</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="কী খুঁজুন..."
                className="pl-9 h-8 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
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
                <TableHead>দৈনিক কল</TableHead>
                <TableHead>রেট লিমিট</TableHead>
                <TableHead>তৈরি</TableHead>
                <TableHead className="pr-6">অ্যাকশন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((k) => (
                <TableRow key={k.name}>
                  <TableCell className="pl-6 font-medium">{k.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <code className="text-xs bg-muted px-2 py-1 rounded font-mono max-w-[150px] truncate">
                        {showKeys[k.name] ? k.key : '••••••••••'}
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
                  <TableCell className="text-muted-foreground text-sm">{k.created}</TableCell>
                  <TableCell className="pr-6">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="size-7"><RefreshCw className="size-3.5" /></Button>
                    </div>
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