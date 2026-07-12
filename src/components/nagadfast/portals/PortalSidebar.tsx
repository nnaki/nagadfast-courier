'use client';

import React, { useState } from 'react';
import {
  Store, Bike, User, ShieldCheck, Warehouse, Package, Building2, DollarSign,
  Users, HeartHandshake, Headphones, LifeBuoy, Brain, BarChart3, Lock, Code2,
  LayoutDashboard, ShoppingCart, Truck, Box, Printer, Zap, FileText, PhoneCall,
  Megaphone, Globe, ShoppingBag, Wallet, Receipt, Bot, Puzzle, Settings, Map,
  ScanLine, KeyRound, TrendingUp, Trophy, CalendarCheck, UserPlus, MapPin,
  ArrowLeftRight, AlertTriangle, HelpCircle, Activity, Workflow, Copy, Shield,
  Server, Settings2, FileSearch, PackageSearch, Grid3x3, UserCheck, Banknote,
  RotateCcw, ArrowRightLeft as ArrowRightLeftIcon, Boxes, PackagePlus,
  ArrowDownToLine, Hand, PieChart, BookOpen, Percent, Landmark, Target,
  Phone, List, Ticket, MessageCircle, ShieldAlert, Mic, Route, Sparkles,
  Heart, Bot as BotIcon, MapPinned, Gauge, Key, FileCode, Webhook, FlaskConical,
  ScrollText, ChevronDown, ChevronRight, LogOut, ChevronLeft, type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore, portalMeta, portalSidebars, type PortalType, type SidebarItem } from '@/lib/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

/* ===== ICON MAP ===== */
const iconMap: Record<string, LucideIcon> = {
  Store, Bike, User, ShieldCheck, Warehouse, Package, Building2, DollarSign,
  Users, HeartHandshake, Headphones, LifeBuoy, Brain, BarChart3, Lock, Code2,
  LayoutDashboard, ShoppingCart, Truck, Box, Printer, Zap, FileText, PhoneCall,
  Megaphone, Globe, ShoppingBag, Wallet, Receipt, Bot, Puzzle, Settings, Map,
  ScanLine, KeyRound, TrendingUp, Trophy, CalendarCheck, UserPlus, MapPin,
  ArrowLeftRight, AlertTriangle, HelpCircle, Activity, Workflow, Copy, Shield,
  Server, Settings2, FileSearch, PackageSearch, Grid3x3, UserCheck, Banknote,
  RotateCcw, ArrowRightLeft: ArrowRightLeftIcon, Boxes, PackagePlus,
  ArrowDownToLine, Hand, PieChart, BookOpen, Percent, Landmark, Target,
  Phone, List, Ticket, MessageCircle, ShieldAlert, Mic, Route, Sparkles,
  Heart, Bot: BotIcon, MapPinned, Gauge, Key, FileCode, Webhook, FlaskConical,
  ScrollText,
};

/* ===== DYNAMIC ICON COMPONENT ===== */
function DynamicIcon({ name, size = 18, className, style }: { name: string; size?: number; className?: string; style?: React.CSSProperties }) {
  const Comp = iconMap[name] || LayoutDashboard;
  return <Comp size={size} className={className} style={style} />;
}

/* ===== SIDEBAR ITEM COMPONENT ===== */
function SidebarItemButton({
  item,
  portalColor,
  isActive,
  collapsed,
  onSelect,
}: {
  item: SidebarItem;
  portalColor: string;
  isActive: boolean;
  collapsed: boolean;
  onSelect: () => void;
}) {
  const button = (
    <button
      onClick={onSelect}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
        'hover:bg-accent/50',
        isActive && 'bg-accent text-accent-foreground shadow-sm',
        collapsed && 'justify-center px-2',
      )}
      style={
        isActive
          ? { backgroundColor: `${portalColor}12`, color: portalColor, borderLeft: `3px solid ${portalColor}` }
          : undefined
      }
    >
      <DynamicIcon
        name={item.icon}
        className="shrink-0"
        style={isActive ? { color: portalColor } : undefined}
      />
      {!collapsed && (
        <span className="flex-1 text-left truncate">{item.label}</span>
      )}
      {!collapsed && item.badge && (
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-md px-1.5 py-0.5 text-[10px] font-bold leading-none',
            item.badgeColor || 'bg-muted text-muted-foreground',
          )}
        >
          {item.badge}
        </span>
      )}
    </button>
  );

  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent side="right" className="flex items-center gap-2">
          {item.label}
          {item.badge && (
            <span className="text-[10px] opacity-70">{item.badge}</span>
          )}
        </TooltipContent>
      </Tooltip>
    );
  }

  return button;
}

/* ===== SIDEBAR GROUP COMPONENT ===== */
function SidebarGroupSection({
  title,
  items,
  portalColor,
  activeModule,
  collapsed,
  onSelectModule,
}: {
  title: string;
  items: SidebarItem[];
  portalColor: string;
  activeModule: string;
  collapsed: boolean;
  onSelectModule: (id: string) => void;
}) {
  const [open, setOpen] = useState(true);

  // If collapsed, render items without group header
  if (collapsed) {
    return (
      <div className="space-y-0.5 py-1">
        {items.map((item) => (
          <SidebarItemButton
            key={item.id}
            item={item}
            portalColor={portalColor}
            isActive={activeModule === item.id}
            collapsed={collapsed}
            onSelect={() => onSelectModule(item.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="py-1">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      >
        <span>{title}</span>
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {open && (
        <div className="space-y-0.5 mt-0.5">
          {items.map((item) => (
            <SidebarItemButton
              key={item.id}
              item={item}
              portalColor={portalColor}
              isActive={activeModule === item.id}
              collapsed={collapsed}
              onSelect={() => onSelectModule(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== MAIN SIDEBAR CONTENT ===== */
function SidebarContent({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const { activePortal, portalModule, setPortalModule, userName, userPhone, logout } = useAppStore();

  if (!activePortal) return null;

  const meta = portalMeta[activePortal];
  const groups = portalSidebars[activePortal];

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Logo Section */}
      <div className="flex items-center gap-3 px-4 py-4 border-b">
        <div
          className="flex size-9 items-center justify-center rounded-lg text-white font-bold text-sm shrink-0"
          style={{ backgroundColor: meta.color }}
        >
          <DynamicIcon name={meta.icon} size={collapsed ? 20 : 18} />
        </div>
        {!collapsed && (
          <div className="flex flex-col min-w-0">
            <span className="text-base font-bold tracking-tight leading-tight">
              <span style={{ color: '#F26522' }}>নগদ</span><span style={{ color: '#C41E3A' }}>ফাস্ট</span>
            </span>
            <span
              className="text-[11px] font-medium leading-tight truncate"
              style={{ color: meta.color }}
            >
              {meta.label}
            </span>
          </div>
        )}
      </div>

      {/* Navigation Groups */}
      <ScrollArea className="flex-1 px-2 py-2">
        <div className="space-y-1">
          {groups.map((group) => (
            <SidebarGroupSection
              key={group.title}
              title={group.title}
              items={group.items}
              portalColor={meta.color}
              activeModule={portalModule}
              collapsed={collapsed}
              onSelectModule={(id) => {
                setPortalModule(id);
                onNavigate?.();
              }}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Bottom Section */}
      <div className="border-t px-2 py-3">
        {!collapsed ? (
          <div className="space-y-2">
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/50">
              <Avatar className="size-8">
                <AvatarFallback
                  className="text-xs font-semibold text-white"
                  style={{ backgroundColor: meta.color }}
                >
                  {userName ? userName.charAt(0).toUpperCase() : 'ন'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate leading-tight">
                  {userName || 'ব্যবহারকারী'}
                </p>
                <p className="text-[11px] text-muted-foreground truncate leading-tight">
                  {userPhone || '০১৭XX-XXXXXX'}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
            >
              <LogOut size={16} />
              <span>লগআউট</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Avatar className="size-8 cursor-default">
                  <AvatarFallback
                    className="text-xs font-semibold text-white"
                    style={{ backgroundColor: meta.color }}
                  >
                    {userName ? userName.charAt(0).toUpperCase() : 'ন'}
                  </AvatarFallback>
                </Avatar>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{userName || 'ব্যবহারকারী'}</p>
                <p className="text-[10px] opacity-70">{userPhone || '০১৭XX-XXXXXX'}</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={logout}
                  className="flex items-center justify-center size-8 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                >
                  <LogOut size={16} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">লগআউট</TooltipContent>
            </Tooltip>
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== EXPORTED SIDEBAR (DESKTOP) ===== */
export default function PortalSidebar() {
  const { sidebarCollapsed, toggleSidebar, activePortal, mobileNavOpen, setMobileNavOpen } = useAppStore();
  const meta = activePortal ? portalMeta[activePortal] : null;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:flex flex-col fixed inset-y-0 left-0 z-40 border-r bg-background transition-all duration-300 ease-in-out',
          sidebarCollapsed ? 'w-16' : 'w-60',
        )}
      >
        <SidebarContent collapsed={sidebarCollapsed} />

        {/* Collapse Toggle */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-20 z-50 flex size-6 items-center justify-center rounded-full border bg-background shadow-sm hover:bg-accent transition-colors"
        >
          <ChevronLeft
            size={14}
            className={cn('transition-transform duration-300', sidebarCollapsed && 'rotate-180')}
          />
        </button>
      </aside>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetTitle className="sr-only">নেভিগেশন মেনু</SheetTitle>
          <SidebarContent
            collapsed={false}
            onNavigate={() => setMobileNavOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Mobile overlay color accent bar */}
      {meta && (
        <div
          className="md:hidden fixed top-0 left-0 right-0 h-1 z-50"
          style={{ backgroundColor: meta.color }}
        />
      )}
    </>
  );
}