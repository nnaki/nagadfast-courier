'use client';

import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Search, Bell, LogOut, Menu } from 'lucide-react';
import { useAppStore, portalMeta, type PortalType } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import PortalSidebar from './PortalSidebar';

/* ===== ROUTER LOADERS ===== */
type ModuleGetter = (id: string) => React.ComponentType | null;
const routerLoaders: Partial<Record<PortalType, () => Promise<ModuleGetter>>> = {
  merchant: () => import('./merchant/merchantRouter').then((m) => m.default),
  rider: () => import('./rider/riderRouter').then((m) => m.default),
  customer: () => import('./customer/customerRouter').then((m) => m.default),
  'ai-command': () => import('./ai-command/aiCommandRouter').then((m) => m.default),
  bi: () => import('./bi/biRouter').then((m) => m.default),
  'call-center': () => import('./call-center/callCenterRouter').then((m) => m.default),
  support: () => import('./support/supportRouter').then((m) => m.default),
};

/* ===== LAZY DASHBOARD IMPORTS ===== */
const MerchantDashboard = lazy(() => import('./merchant/MerchantDashboard'));
const RiderDashboard = lazy(() => import('./rider/RiderDashboard'));
const CustomerDashboard = lazy(() => import('./customer/CustomerDashboard'));
const SuperAdminDashboard = lazy(() => import('./super-admin/SuperAdminDashboard'));
const HubDashboard = lazy(() => import('./hub/HubDashboard'));
const WarehouseDashboard = lazy(() => import('./warehouse/WarehouseDashboard'));
const FranchiseDashboard = lazy(() => import('./franchise/FranchiseDashboard'));
const FinanceDashboard = lazy(() => import('./finance/FinanceDashboard'));
const HRMDashboard = lazy(() => import('./hrm/HRMDashboard'));
const CRMDashboard = lazy(() => import('./crm/CRMDashboard'));
const CallCenterDashboard = lazy(() => import('./call-center/CallCenterDashboard'));
const SupportDashboard = lazy(() => import('./support/SupportDashboard'));
const AICommandDashboard = lazy(() => import('./ai-command/AICommandDashboard'));
const BIDashboard = lazy(() => import('./bi/BIDashboard'));
const SecurityDashboard = lazy(() => import('./security/SecurityDashboard'));
const DeveloperPortalDashboard = lazy(() => import('./developer-portal/DeveloperPortalDashboard'));

/* ===== DASHBOARD COMPONENT MAP ===== */
const dashboardMap: Record<PortalType, React.ComponentType> = {
  merchant: MerchantDashboard,
  rider: RiderDashboard,
  customer: CustomerDashboard,
  'super-admin': SuperAdminDashboard,
  hub: HubDashboard,
  warehouse: WarehouseDashboard,
  franchise: FranchiseDashboard,
  finance: FinanceDashboard,
  hrm: HRMDashboard,
  crm: CRMDashboard,
  'call-center': CallCenterDashboard,
  support: SupportDashboard,
  'ai-command': AICommandDashboard,
  bi: BIDashboard,
  security: SecurityDashboard,
  'developer-portal': DeveloperPortalDashboard,
};

/* ===== LOADING FALLBACK ===== */
function DashboardSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-card p-6 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card p-6 space-y-3">
        <Skeleton className="h-5 w-40" />
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===== MODULE LOADER (USES ROUTERS) ===== */
function ModuleLoader({ portal, moduleId }: { portal: PortalType; moduleId: string }) {
  const [ModuleComponent, setModuleComponent] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    const loader = routerLoaders[portal];
    if (!loader) return;
    let cancelled = false;
    loader().then((getModule) => {
      if (cancelled) return;
      const Component = getModule(moduleId);
      setModuleComponent(() => Component);
    });
    return () => { cancelled = true; };
  }, [portal, moduleId]);

  if (!ModuleComponent) return <DashboardSkeleton />;
  return <ModuleComponent />;
}

/* ===== NON-DASHBOARD MODULE PLACEHOLDER ===== */
function ModulePlaceholder() {
  const { portalModule, activePortal } = useAppStore();
  const meta = activePortal ? portalMeta[activePortal] : null;
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div
        className="size-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ backgroundColor: meta ? `${meta.color}15` : '#f0f0f0' }}
      >
        <div
          className="size-8 rounded-lg"
          style={{ backgroundColor: meta?.color || '#ccc' }}
        />
      </div>
      <h2 className="text-xl font-semibold text-foreground mb-2">
        {portalModule === 'dashboard' ? 'ড্যাশবোর্ড লোড হচ্ছে...' : `"${portalModule}" মডিউল`}
      </h2>
      <p className="text-sm text-muted-foreground max-w-md">
        এই মডিউলটি শীঘ্রই উপলব্ধ হবে। ড্যাশবোর্ডে ফিরে যেতে সাইডবার থেকে &ldquo;ড্যাশবোর্ড&rdquo; নির্বাচন করুন।
      </p>
    </div>
  );
}

/* ===== TOP BAR ===== */
function TopBar() {
  const { activePortal, userName, logout, sidebarCollapsed, mobileNavOpen, setMobileNavOpen } = useAppStore();
  const meta = activePortal ? portalMeta[activePortal] : null;

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 transition-all duration-300',
        sidebarCollapsed ? 'left-0 md:left-16' : 'left-0 md:left-60',
      )}
    >
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden shrink-0"
        onClick={() => setMobileNavOpen(true)}
      >
        <Menu size={20} />
        <span className="sr-only">মেনু</span>
      </Button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="অর্ডার খুঁজুন, মডিউল সার্চ করুন..."
          className="pl-9 h-9 bg-muted/50 border-0 focus-visible:ring-1"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Notification Bell */}
        <Button variant="ghost" size="icon" className="relative shrink-0">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-red-500" />
          <span className="sr-only">নোটিফিকেশন</span>
        </Button>

        {/* User Info */}
        <div className="hidden sm:flex items-center gap-3 pl-2 border-l">
          <Avatar className="size-8">
            <AvatarFallback
              className="text-xs font-semibold text-white"
              style={{ backgroundColor: meta?.color || '#6b7280' }}
            >
              {userName ? userName.charAt(0).toUpperCase() : 'ন'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium text-foreground">
              {userName || 'ব্যবহারকারী'}
            </span>
            <span
              className="text-[11px] font-medium"
              style={{ color: meta?.color }}
            >
              {meta?.label || ''}
            </span>
          </div>
        </div>

        {/* Logout */}
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 text-muted-foreground hover:text-red-500"
          onClick={logout}
        >
          <LogOut size={18} />
          <span className="sr-only">লগআউট</span>
        </Button>
      </div>
    </header>
  );
}

/* ===== MAIN PORTAL LAYOUT ===== */
export default function PortalLayout() {
  const { activePortal, portalModule, sidebarCollapsed } = useAppStore();

  if (!activePortal) return null;

  const meta = portalMeta[activePortal];
  const DashboardComponent = dashboardMap[activePortal];
  const showDashboard = portalModule === 'dashboard';

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Sidebar */}
      <PortalSidebar />

      {/* Main Area */}
      <div
        className={cn(
          'transition-all duration-300',
          sidebarCollapsed ? 'md:pl-16' : 'md:pl-60',
        )}
      >
        {/* Top Bar */}
        <TopBar />

        {/* Content */}
        <main className="pt-14 min-h-screen">
          {showDashboard && DashboardComponent ? (
            <Suspense fallback={<DashboardSkeleton />}>
              <DashboardComponent />
            </Suspense>
          ) : routerLoaders[activePortal] ? (
            <ModuleLoader portal={activePortal} moduleId={portalModule} />
          ) : (
            <ModulePlaceholder />
          )}
        </main>
      </div>
    </div>
  );
}