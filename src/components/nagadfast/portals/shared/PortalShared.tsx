'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

/* ===== PageHeader ===== */
export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void; icon?: LucideIcon };
}) {
  const Icon = action?.icon;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      {action && (
        <Button onClick={action.onClick} size="sm">
          {Icon && <Icon className="size-4 mr-2" />}
          {action.label}
        </Button>
      )}
    </div>
  );
}

/* ===== EmptyState ===== */
export function EmptyState({
  icon: Icon,
  message,
  action,
}: {
  icon: LucideIcon;
  message: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-6">
      <div className="size-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
        <Icon className="size-7 text-muted-foreground" />
      </div>
      <p className="text-sm text-muted-foreground max-w-sm">{message}</p>
      {action && (
        <Button variant="outline" size="sm" className="mt-4" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

/* ===== StatusBadge ===== */
const statusMap: Record<string, string> = {
  'সক্রিয়': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'নিষ্ক্রিয়': 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400',
  'ব্লক': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'পেন্ডিং': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'সম্পন্ন': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'চলমান': 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400',
  'তদন্তাধীন': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'বাতিল': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'অপেক্ষমান': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'অনুমোদিত': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'প্রত্যাখ্যাত': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'সক্রিয়': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'এক্সপায়ার্ড': 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400',
  'সাফল্য': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'ব্যর্থ': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'সমস্যা': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'সংযুক্ত': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'বিচ্ছিন্ন': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export function StatusBadge({ status }: { status: string }) {
  const classes = statusMap[status] || 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
  return (
    <Badge variant="secondary" className={classes}>
      {status}
    </Badge>
  );
}