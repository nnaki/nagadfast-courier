'use client';
import dynamic from 'next/dynamic';

const modules: Record<string, React.ComponentType> = {
  'recruitment': dynamic(() => import('./modules/Recruitment')),
  'employees': dynamic(() => import('./modules/EmployeeList')),
  'payroll': dynamic(() => import('./modules/HRMPayroll')),
  'attendance': dynamic(() => import('./modules/HRMAttendance')),
  'leave': dynamic(() => import('./modules/LeaveManagement')),
};

export default function getModule(id: string) {
  return modules[id] || null;
}