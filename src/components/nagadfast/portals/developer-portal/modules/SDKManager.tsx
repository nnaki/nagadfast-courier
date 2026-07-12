'use client';

import { Package, Download, Star, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHeader } from '../shared/PortalShared';

const kpis = [
  { label: 'SDK উপলব্ধ', value: '৪', change: 'PHP, Node.js, Python, Java', icon: Package, bg: 'from-gray-600 to-gray-700' },
  { label: 'মোট ডাউনলোড', value: '১২,৪৫০', change: 'এই মাসে ২,৩৪০', icon: Download, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'গড় রেটিং', value: '৪.৬/৫', change: '১২৮টি রিভিউ', icon: Star, bg: 'from-amber-500 to-amber-600' },
  { label: 'সর্বশেষ রিলিজ', value: 'v2.4.0', change: '৩ দিন আগে প্রকাশ', icon: Package, bg: 'from-sky-500 to-sky-600' },
];

const sdks = [
  {
    name: 'nagadfast-php-sdk',
    language: 'PHP',
    version: 'v2.4.0',
    downloads: '৫,২৩০',
    rating: '৪.৭/৫',
    updated: '২০২৪-১২-১২',
    requirements: 'PHP 8.0+, Composer',
    status: 'সক্রিয়',
  },
  {
    name: '@nagadfast/node-sdk',
    language: 'Node.js',
    version: 'v2.3.1',
    downloads: '৩,৮৯০',
    rating: '৪.৫/৫',
    updated: '২০২৪-১২-১০',
    requirements: 'Node.js 18+, npm',
    status: 'সক্রিয়',
  },
  {
    name: 'nagadfast-python',
    language: 'Python',
    version: 'v2.2.0',
    downloads: '২,১৪৫',
    rating: '৪.৮/৫',
    updated: '২০২৪-১২-০৮',
    requirements: 'Python 3.9+, pip',
    status: 'সক্রিয়',
  },
  {
    name: 'nagadfast-java-sdk',
    language: 'Java',
    version: 'v2.1.0',
    downloads: '১,১৮৫',
    rating: '৪.৪/৫',
    updated: '২০২৪-১১-২৫',
    requirements: 'Java 11+, Maven',
    status: 'সক্রিয়',
  },
];

const langColor: Record<string, string> = {
  PHP: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  'Node.js': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Python: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  Java: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function SDKManager() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <PageHeader
        title="SDK ম্যানেজার"
        description="অফিসিয়াল SDK ডাউনলোড ও ডকুমেন্টেশন"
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sdks.map((sdk) => (
          <Card key={sdk.name} className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base font-mono">{sdk.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className={langColor[sdk.language]}>{sdk.language}</Badge>
                    <Badge variant="outline">{sdk.version}</Badge>
                    <Badge variant="secondary" className="bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400">★ {sdk.rating}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs">ডাউনলোড</p>
                  <p className="font-semibold">{sdk.downloads}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">আপডেট</p>
                  <p className="font-semibold">{sdk.updated}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">প্রয়োজনীয়তা</p>
                  <p className="font-semibold text-xs">{sdk.requirements}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  <Download className="size-4 mr-2" />
                  ডাউনলোড
                </Button>
                <Button size="sm" variant="outline">
                  <ExternalLink className="size-4 mr-2" />
                  ডকস
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}