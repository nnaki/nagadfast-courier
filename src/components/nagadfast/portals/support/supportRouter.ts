'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'tickets': dynamic(() => import('./modules/TicketManager')),
  'chat': dynamic(() => import('./modules/LiveChat')),
  'knowledge': dynamic(() => import('./modules/KnowledgeBase')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}