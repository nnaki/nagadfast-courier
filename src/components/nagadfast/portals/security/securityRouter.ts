'use client';

import dynamic from 'next/dynamic';
const modules: Record<string, React.ComponentType> = {
  'rbac': dynamic(() => import('./modules/RBAC')),
  'kyc': dynamic(() => import('./modules/KYCAML')),
  'api-keys': dynamic(() => import('./modules/SecurityApiKeyManager')),
  'audit': dynamic(() => import('./modules/SecurityAuditLog')),
  'incidents': dynamic(() => import('./modules/IncidentManager')),
};
export default function getSecurityModule(id: string) {
  return modules[id] || null;
}