'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'sales': dynamic(() => import('./modules/SalesReport')),
  'operations': dynamic(() => import('./modules/OperationsReport')),
  'finance': dynamic(() => import('./modules/FinanceReport')),
  'dashboards': dynamic(() => import('./modules/CustomDashboards')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}