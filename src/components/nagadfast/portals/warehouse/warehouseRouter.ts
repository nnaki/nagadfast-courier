'use client';

import dynamic from 'next/dynamic';
const modules: Record<string, React.ComponentType> = {
  'receiving': dynamic(() => import('./modules/WarehouseReceiving')),
  'putaway': dynamic(() => import('./modules/WarehousePutaway')),
  'picking': dynamic(() => import('./modules/WarehousePicking')),
  'bell-storage': dynamic(() => import('./modules/WarehouseBellStorage')),
};
export default function getWarehouseModule(id: string) {
  return modules[id] || null;
}