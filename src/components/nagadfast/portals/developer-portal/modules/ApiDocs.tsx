'use client';

import { FileCode, BookOpen, Zap, ChevronRight, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'API এন্ডপয়েন্ট', value: '৪৭', change: '১২টি v2 আপগ্রেড', icon: FileCode, bg: 'from-gray-600 to-gray-700' },
  { label: 'এন্ডপয়েন্ট ডকুমেন্টেড', value: '৯৫.৭%', change: '২টি পেন্ডিং', icon: BookOpen, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'SDK উপলব্ধ', value: '৪', change: 'PHP, Node.js, Python, Java', icon: Zap, bg: 'from-amber-500 to-amber-600' },
  { label: 'ডেভেলপার', value: '৩২৪', change: '৪৫টি এই মাসে জয়েন', icon: FileCode, bg: 'from-sky-500 to-sky-600' },
];

const endpoints = [
  { method: 'POST', path: '/v2/orders/create', desc: 'নতুন অর্ডার তৈরি করুন', version: 'v2', auth: 'হ্যাঁ' },
  { method: 'GET', path: '/v2/orders/{id}', desc: 'অর্ডারের বিস্তারিত দেখুন', version: 'v2', auth: 'হ্যাঁ' },
  { method: 'GET', path: '/v2/orders/tracking/{tracking_id}', desc: 'রিয়েল-টাইম ট্র্যাকিং তথ্য', version: 'v2', auth: 'ঐচ্ছিক' },
  { method: 'PUT', path: '/v2/orders/{id}/cancel', desc: 'অর্ডার বাতিল করুন', version: 'v2', auth: 'হ্যাঁ' },
  { method: 'POST', path: '/v2/parcels/bulk-create', desc: 'একসাথে একাধিক পার্সেল তৈরি', version: 'v2', auth: 'হ্যাঁ' },
  { method: 'GET', path: '/v2/pricing/calculate', desc: 'ডেলিভারি চার্জ ক্যালকুলেট', version: 'v2', auth: 'না' },
  { method: 'POST', path: '/v2/payments/request', desc: 'COD কালেকশন রিকোয়েস্ট', version: 'v2', auth: 'হ্যাঁ' },
  { method: 'GET', path: '/v1/areas', desc: 'সার্ভিসেবল এরিয়ার তালিকা', version: 'v1', auth: 'না' },
  { method: 'GET', path: '/v2/merchants/balance', desc: 'মার্চেন্ট ব্যালেন্স চেক', version: 'v2', auth: 'হ্যাঁ' },
  { method: 'POST', path: '/v2/webhooks/configure', desc: 'ওয়েবহুক ইভেন্ট কনফিগার', version: 'v2', auth: 'হ্যাঁ' },
];

const methodColor: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  POST: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  PUT: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  DELETE: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function ApiDocs() {
  const [search, setSearch] = useState('');
  const filtered = endpoints.filter(
    (e) => e.path.includes(search) || e.desc.includes(search)
  );

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="API ডকুমেন্টেশন"
        description="নগদফাস্ট REST API — সকল এন্ডপয়েন্টের ডকুমেন্টেশন"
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
            <CardTitle className="text-base">API এন্ডপয়েন্টস</CardTitle>
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="এন্ডপয়েন্ট খুঁজুন..."
                className="pl-9 h-8 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-[500px] overflow-y-auto">
            <div className="divide-y">
              {filtered.map((ep, i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-3 hover:bg-muted/50 transition-colors">
                  <Badge variant="secondary" className={`w-16 justify-center shrink-0 font-mono text-xs ${methodColor[ep.method]}`}>
                    {ep.method}
                  </Badge>
                  <code className="text-sm font-mono text-foreground shrink-0">{ep.path}</code>
                  <span className="text-sm text-muted-foreground flex-1 truncate hidden sm:block">{ep.desc}</span>
                  <Badge variant="outline" className="text-xs shrink-0">{ep.version}</Badge>
                  {ep.auth === 'হ্যাঁ' && (
                    <Badge variant="secondary" className="bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 text-xs shrink-0">Auth</Badge>
                  )}
                  <ChevronRight className="size-4 text-muted-foreground shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}