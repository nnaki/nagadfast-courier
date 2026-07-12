'use client';

import dynamic from 'next/dynamic';
const modules: Record<string, React.ComponentType> = {
  'operations': dynamic(() => import('./modules/FranchiseOperations')),
  'revenue': dynamic(() => import('./modules/RevenueShare')),
  'performance': dynamic(() => import('./modules/PerformanceMetrics')),
};
export default function getFranchiseModule(id: string) {
  return modules[id] || null;
}