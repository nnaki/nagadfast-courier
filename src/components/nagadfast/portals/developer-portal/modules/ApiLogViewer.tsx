'use client';

import { ScrollText, Zap, Clock, AlertCircle, Search, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'আজকের মোট কল', value: '১.২M', change: '১৫% গত সপ্তাহের তুলনায়', icon: ScrollText, bg: 'from-gray-600 to-gray-700' },
  { label: 'সাফল্য হার', value: '৯৭.৩%', change: '২.৭% ত্রুটি', icon: Zap, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় লেটেন্সি', value: '৮৫ms', change: 'p95: ২২০ms', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'এরর রেট', value: '২.৭%', change: '৪০১ সবচেয়ে বেশি', icon: AlertCircle, bg: 'from-red-500 to-red-600' },
];

const statusColor: Record<string, string> = {
  '200': 'text-emerald-600',
  '201': 'text-sky-600',
  '400': 'text-amber-600',
  '401': 'text-red-600',
  '403': 'text-red-600',
  '404': 'text-amber-600',
  '429': 'text-orange-600',
  '500': 'text-red-600',
};

const logs = [
  { time: '১৪:৩২:১৫', method: 'POST', path: '/v2/orders/create', status: 201, latency: '৯৫ms', ip: '১০৩.১০৫.xx.xx', keyName: 'বিক্রয় ডট কম', userAgent: 'PHP-SDK/2.4.0' },
  { time: '১৪:৩২:১৪', method: 'GET', path: '/v2/orders/ORD-48291', status: 200, latency: '৩৮ms', ip: '১৭৩.২৪৯.xx.xx', keyName: 'দারাজ বিডি', userAgent: 'node-sdk/2.3.1' },
  { time: '১৪:৩২:১২', method: 'POST', path: '/v2/parcels/bulk-create', status: 200, latency: '২৩৫ms', ip: '১১৫.১৮৭.xx.xx', keyName: 'পাঠাও ইন্টিগ্রেশন', userAgent: 'Python-SDK/2.2.0' },
  { time: '১৪:৩২:১০', method: 'GET', path: '/v2/pricing/calculate', status: 200, latency: '২৮ms', ip: '১০৩.১০৫.xx.xx', keyName: 'আকিজ টেস্টিং', userAgent: 'curl/8.0' },
  { time: '১৪:৩২:০৮', method: 'PUT', path: '/v2/orders/ORD-48290/cancel', status: 403, latency: '১২ms', ip: '১৯২.১৬৮.xx.xx', keyName: 'বিক্রয় ডট কম', userAgent: 'PHP-SDK/2.4.0' },
  { time: '১৪:৩২:০৫', method: 'POST', path: '/v2/payments/request', status: 429, latency: '৫ms', ip: '১৭৩.২৪৯.xx.xx', keyName: 'দারাজ বিডি', userAgent: 'node-sdk/2.3.1' },
  { time: '১৪:৩২:০৩', method: 'GET', path: '/v2/areas?zone=dhaka', status: 200, latency: '১৫ms', ip: '১০৩.১০৫.xx.xx', keyName: '—', userAgent: 'Mozilla/5.0' },
  { time: '১৪:৩২:০০', method: 'POST', path: '/v2/webhooks/configure', status: 200, latency: '৪৫ms', ip: '১১৫.১৮৭.xx.xx', keyName: 'পাঠাও ইন্টিগ্রেশন', userAgent: 'Python-SDK/2.2.0' },
  { time: '১৪:৩১:৫৮', method: 'GET', path: '/v2/merchants/balance', status: 401, latency: '৮ms', ip: '১৯২.১৬৮.xx.xx', keyName: 'পুরনো পার্টনার', userAgent: 'Java-SDK/2.1.0' },
  { time: '১৪:৩১:৫৫', method: 'POST', path: '/v2/orders/create', status: 500, latency: '২১০০ms', ip: '১০৩.১০৫.xx.xx', keyName: 'বিক্রয় ডট কম', userAgent: 'PHP-SDK/2.4.0' },
];

const methodColor: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  POST: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  PUT: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  DELETE: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function ApiLogViewer() {
  const [search, setSearch] = useState('');
  const filtered = logs.filter(
    (l) => l.path.includes(search) || l.keyName.includes(search) || String(l.status).includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="API রিকোয়েস্ট লগ"
        description="সকল API কলের বিস্তারিত লগ ও বিশ্লেষণ"
        action={{ label: 'রিপোর্ট ডাউনলোড', icon: Download, onClick: () => {} }}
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
            <CardTitle className="text-base">লগ এন্ট্রি</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="পাথ, কী, স্ট্যাটাস খুঁজুন..."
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
                  <TableHead className="pl-6 w-[80px]">সময়</TableHead>
                  <TableHead>মেথড</TableHead>
                  <TableHead>পাথ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead>লেটেন্সি</TableHead>
                  <TableHead>কী</TableHead>
                  <TableHead>UA</TableHead>
                  <TableHead className="pr-6">IP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((l, i) => (
                  <TableRow key={i}>
                    <TableCell className="pl-6 font-mono text-xs text-muted-foreground">{l.time}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`w-14 justify-center font-mono text-xs ${methodColor[l.method]}`}>
                        {l.method}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs max-w-[200px] truncate">{l.path}</TableCell>
                    <TableCell>
                      <span className={`font-mono text-xs font-semibold ${statusColor[String(l.status)] || 'text-muted-foreground'}`}>
                        {l.status}
                      </span>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{l.latency}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{l.keyName}</TableCell>
                    <TableCell className="text-xs text-muted-foreground max-w-[120px] truncate">{l.userAgent}</TableCell>
                    <TableCell className="pr-6 font-mono text-xs text-muted-foreground">{l.ip}</TableCell>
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