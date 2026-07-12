'use client';

import { Webhook, Plus, Zap, AlertCircle, CheckCircle2, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'ওয়েবহুক সক্রিয়', value: '২৩', change: '৩টি এই সপ্তাহে যোগ', icon: Webhook, bg: 'from-gray-600 to-gray-700' },
  { label: 'মোট ডেলিভারি (আজ)', value: '১৪,৫৬০', change: '৯৯.২% সাফল্য হার', icon: Zap, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ব্যর্থ ডেলিভারি', value: '১১৫', change: 'অটো-রিট্রাই চলছে', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
  { label: 'গড় লেটেন্সি', value: '৪২ms', change: 'p95: ১২০ms', icon: CheckCircle2, bg: 'from-amber-500 to-amber-600' },
];

const webhooks = [
  { url: 'https://shop.bikroy.com/api/nf/webhook', events: ['order.created', 'order.delivered'], status: 'সক্রিয়', success: '৯৯.৮%', lastDelivery: '১ মিনিট আগে', failures: '৩' },
  { url: 'https://api.daraz.com.bd/hooks/nagad', events: ['parcel.picked', 'parcel.returned'], status: 'সক্রিয়', success: '৯৯.৫%', lastDelivery: '৩ মিনিট আগে', failures: '৭' },
  { url: 'https://erp.ajkerdeal.com/webhook', events: ['payment.collected'], status: 'সক্রিয়', success: '৯৮.২%', lastDelivery: '৫ মিনিট আগে', failures: '২১' },
  { url: 'https://crm.bkash.com/nagadfast/events', events: ['rider.assigned', 'rider.completed'], status: 'সক্রিয়', success: '১০০%', lastDelivery: '১০ মিনিট আগে', failures: '০' },
  { url: 'https://staging.merchant.test.com/hook', events: ['order.created'], status: 'নিষ্ক্রিয়', success: '—', lastDelivery: '২ দিন আগে', failures: '১৫' },
  { url: 'https://analytics.partner.com/track', events: ['order.created', 'order.delivered', 'payment.collected'], status: 'সক্রিয়', success: '৯৯.৯%', lastDelivery: '২ মিনিট আগে', failures: '১' },
];

export default function WebhookManager() {
  const [search, setSearch] = useState('');
  const filtered = webhooks.filter((w) => w.url.includes(search));
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="ওয়েবহুক ম্যানেজমেন্ট"
        description="ইভেন্ট-ভিত্তিক ওয়েবহুক কনফিগারেশন ও মনিটরিং"
        action={{ label: 'নতুন ওয়েবহুক', icon: Plus, onClick: () => {} }}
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
            <CardTitle className="text-base">ওয়েবহুক তালিকা</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="URL খুঁজুন..."
                className="pl-9 h-8 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[500px] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">URL</TableHead>
                  <TableHead>ইভেন্টস</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead>সাফল্য হার</TableHead>
                  <TableHead>ব্যর্থ</TableHead>
                  <TableHead>শেষ ডেলিভারি</TableHead>
                  <TableHead className="pr-6">টগল</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((w, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6 font-mono text-xs max-w-[240px] truncate">{w.url}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {w.events.map((e) => (
                          <Badge key={e} variant="outline" className="text-xs">{e}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell><StatusBadge status={w.status} /></TableCell>
                    <TableCell className="text-sm font-medium">{w.success}</TableCell>
                    <TableCell>
                      <Badge variant={parseInt(w.failures) > 10 ? 'destructive' : 'secondary'} className="text-xs">
                        {w.failures}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{w.lastDelivery}</TableCell>
                    <TableCell className="pr-6">
                      <Switch defaultChecked={w.status === 'সক্রিয়'} />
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