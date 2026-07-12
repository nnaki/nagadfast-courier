'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'leads': dynamic(() => import('./modules/LeadManagement')),
  'merchants': dynamic(() => import('./modules/MerchantRelations')),
  'customers': dynamic(() => import('./modules/Customer360')),
  'campaigns': dynamic(() => import('./modules/CampaignManager')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}