'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'routes': dynamic(() => import('./modules/RouteTasks')),
  'bell-scan': dynamic(() => import('./modules/BellScan')),
  'otp': dynamic(() => import('./modules/OTPVerification')),
  'wallet': dynamic(() => import('./modules/RiderWallet')),
  'earnings': dynamic(() => import('./modules/Earnings')),
  'leaderboard': dynamic(() => import('./modules/Leaderboard')),
  'attendance': dynamic(() => import('./modules/Attendance')),
  'referral': dynamic(() => import('./modules/Referral')),
  'profile': dynamic(() => import('./modules/Profile')),
};

export default function getRiderModule(id: string) {
  return modules[id] || null;
}