'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'oms': dynamic(() => import('./modules/OrderManagement')),
  'inventory': dynamic(() => import('./modules/Inventory')),
  'dispatch': dynamic(() => import('./modules/CourierDispatch')),
  'fulfillment': dynamic(() => import('./modules/Fulfillment')),
  'labels': dynamic(() => import('./modules/LabelPrint')),
  'bypass': dynamic(() => import('./modules/BypassBooking')),
  'analog': dynamic(() => import('./modules/AnalogBooking')),
  'crm': dynamic(() => import('./modules/MerchantCRM')),
  'marketing': dynamic(() => import('./modules/MarketingHub')),
  'website-builder': dynamic(() => import('./modules/WebsiteBuilder')),
  'nagadmart': dynamic(() => import('./modules/NagadMartShop')),
  'finance': dynamic(() => import('./modules/CODWallet')),
  'billing': dynamic(() => import('./modules/Billing')),
  'team': dynamic(() => import('./modules/TeamManagement')),
  'automation': dynamic(() => import('./modules/Automation')),
  'integrations': dynamic(() => import('./modules/Integrations')),
  'settings': dynamic(() => import('./modules/Settings')),
  'kyc': dynamic(() => import('./modules/KYC')),
};

export default function getMerchantModule(id: string) {
  return modules[id] || null;
}