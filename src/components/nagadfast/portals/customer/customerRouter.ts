'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'track': dynamic(() => import('./modules/ParcelTracking')),
  'orders': dynamic(() => import('./modules/MyOrders')),
  'wallet': dynamic(() => import('./modules/DigitalWallet')),
  'transactions': dynamic(() => import('./modules/Transactions')),
  'disputes': dynamic(() => import('./modules/DisputeReturn')),
  'help': dynamic(() => import('./modules/HelpCenter')),
  'profile': dynamic(() => import('./modules/CustomerProfile')),
};

export default function getCustomerModule(id: string) {
  return modules[id] || null;
}