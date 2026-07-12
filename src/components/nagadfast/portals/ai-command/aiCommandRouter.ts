'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'fraud': dynamic(() => import('./modules/FraudDetection')),
  'voice-agent': dynamic(() => import('./modules/VoiceAgent')),
  'route-opt': dynamic(() => import('./modules/RouteOptimization')),
  'forecasting': dynamic(() => import('./modules/DemandForecasting')),
  'recommendation': dynamic(() => import('./modules/AIRecommendation')),
  'sentiment': dynamic(() => import('./modules/SentimentAnalysis')),
  'bot-protection': dynamic(() => import('./modules/BotProtection')),
  'support-ai': dynamic(() => import('./modules/SupportAI')),
  'zone-demand': dynamic(() => import('./modules/ZoneDemand')),
  'workflows': dynamic(() => import('./modules/WorkflowStudio')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}