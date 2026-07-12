'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'calls': dynamic(() => import('./modules/ActiveCalls')),
  'ai-monitor': dynamic(() => import('./modules/AIMonitor')),
  'queue': dynamic(() => import('./modules/CallQueue')),
  'agents': dynamic(() => import('./modules/AgentManager')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}