'use client';

import dynamic from 'next/dynamic';
const modules: Record<string, React.ComponentType> = {
  'api-docs': dynamic(() => import('./modules/ApiDocs')),
  'sdk': dynamic(() => import('./modules/SDKManager')),
  'webhooks': dynamic(() => import('./modules/WebhookManager')),
  'sandbox': dynamic(() => import('./modules/SandboxConsole')),
  'api-keys': dynamic(() => import('./modules/ApiKeyManager')),
  'logs': dynamic(() => import('./modules/ApiLogViewer')),
};
export default function getDeveloperModule(id: string) {
  return modules[id] || null;
}