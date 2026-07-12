'use client';

import { FlaskConical, Play, Copy, RotateCcw, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader, StatusBadge } from '../shared/PortalShared';
import { useState } from 'react';

const kpis = [
  { label: 'আজকের রিকোয়েস্ট', value: '৮৫৬', change: '৪৫ ডেভেলপার সক্রিয়', icon: FlaskConical, bg: 'from-gray-600 to-gray-700' },
  { label: 'গড় রেসপন্স টাইম', value: '১২০ms', change: 'প্রোডাকশন: ৮৫ms', icon: Clock, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সাফল্য হার', value: '৯৭.৩%', change: '২৩টি ত্রুটি আজ', icon: Play, bg: 'from-amber-500 to-amber-600' },
  { label: 'কভারেজ', value: '৪৫/৪৭', change: '৯৫.৭% এন্ডপয়েন্ট', icon: FlaskConical, bg: 'from-sky-500 to-sky-600' },
];

const recentTests = [
  { method: 'POST', endpoint: '/v2/orders/create', status: 'সাফল্য', code: 201, time: '৯৫ms', timestamp: '১৪:৩২:০৫' },
  { method: 'GET', endpoint: '/v2/orders/ORD-48291', status: 'সাফল্য', code: 200, time: '৪২ms', timestamp: '১৪:৩১:৪৫' },
  { method: 'PUT', endpoint: '/v2/orders/ORD-48290/cancel', status: 'ব্যর্থ', code: 403, time: '১৫ms', timestamp: '১৪:৩১:২০' },
  { method: 'POST', endpoint: '/v2/parcels/bulk-create', status: 'সাফল্য', code: 201, time: '২৩৫ms', timestamp: '১৪:৩০:১০' },
  { method: 'GET', endpoint: '/v2/pricing/calculate?zone=dhaka&weight=500', status: 'সাফল্য', code: 200, time: '৩৮ms', timestamp: '১৪:২৯:৫৫' },
  { method: 'POST', endpoint: '/v2/payments/request', status: 'সাফল্য', code: 200, time: '১১০ms', timestamp: '১৪:২৯:৩০' },
];

const methodColor: Record<string, string> = {
  GET: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  POST: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  PUT: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  DELETE: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const codeColor: Record<number, string> = {
  200: 'text-emerald-600',
  201: 'text-sky-600',
  400: 'text-amber-600',
  401: 'text-red-600',
  403: 'text-red-600',
  404: 'text-amber-600',
  500: 'text-red-600',
};

export default function SandboxConsole() {
  const [endpoint, setEndpoint] = useState('/v2/orders/create');
  const [method, setMethod] = useState('POST');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      setResponse(JSON.stringify({
        success: true,
        data: { orderId: 'ORD-TEST-' + Math.floor(Math.random() * 99999), status: 'created', message: 'স্যান্ডবক্সে অর্ডার তৈরি হয়েছে' },
        meta: { environment: 'sandbox', timestamp: new Date().toISOString() }
      }, null, 2));
      setLoading(false);
    }, 600);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="স্যান্ডবক্স কনসোল"
        description="API এন্ডপয়েন্ট টেস্ট করুন — রিয়েল ডাটা পরিবর্তন হবে না"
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

      {/* API Tester */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">API টেস্টার</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              className="h-9 w-full sm:w-28 rounded-md border bg-background px-3 text-sm"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
            </select>
            <Input
              value={endpoint}
              onChange={(e) => setEndpoint(e.target.value)}
              placeholder="/v2/orders/create"
              className="font-mono text-sm"
            />
            <Button onClick={handleSend} disabled={loading} className="shrink-0">
              {loading ? (
                <span className="flex items-center gap-2"><RotateCcw className="size-4 animate-spin" /> প্রসেসিং...</span>
              ) : (
                <span className="flex items-center gap-2"><Play className="size-4" /> পাঠান</span>
              )}
            </Button>
          </div>
          {response && (
            <div className="relative">
              <pre className="bg-muted rounded-lg p-4 text-xs font-mono overflow-x-auto max-h-64 overflow-y-auto">
                {response}
              </pre>
              <Button variant="ghost" size="icon" className="absolute top-2 right-2 size-7" onClick={() => navigator.clipboard.writeText(response)}>
                <Copy className="size-3.5" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Tests */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">সাম্প্রতিক টেস্ট</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <div className="divide-y">
              {recentTests.map((t, i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-2.5 hover:bg-muted/50 transition-colors text-sm">
                  <Badge variant="secondary" className={`w-14 justify-center font-mono text-xs shrink-0 ${methodColor[t.method]}`}>
                    {t.method}
                  </Badge>
                  <code className="font-mono text-xs flex-1 truncate">{t.endpoint}</code>
                  <span className={`font-mono text-xs font-semibold ${codeColor[t.code] || ''}`}>{t.code}</span>
                  <span className="text-xs text-muted-foreground w-14 text-right">{t.time}</span>
                  <span className="text-xs text-muted-foreground w-20 text-right">{t.timestamp}</span>
                  <StatusBadge status={t.status} />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}