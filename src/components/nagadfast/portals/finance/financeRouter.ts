'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'cod': dynamic(() => import('./modules/CODManagement')),
  'merchant-settlement': dynamic(() => import('./modules/MerchantSettlement')),
  'franchise-settlement': dynamic(() => import('./modules/FranchiseSettlement')),
  'rider-commission': dynamic(() => import('./modules/RiderCommission')),
  'payroll': dynamic(() => import('./modules/Payroll')),
  'ledger': dynamic(() => import('./modules/GeneralLedger')),
  'vat': dynamic(() => import('./modules/VATAIT')),
  'banking': dynamic(() => import('./modules/Banking')),
  'audit': dynamic(() => import('./modules/AuditTrail')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}