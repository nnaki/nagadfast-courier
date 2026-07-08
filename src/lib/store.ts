import { create } from 'zustand';

/* ===== PUBLIC PAGES ===== */
export type PublicPage =
  | 'home'
  | 'merchant'
  | 'enterprise'
  | 'pricing'
  | 'coverage'
  | 'blog'
  | 'career'
  | 'developer'
  | 'calculator'
  | 'investor'
  | 'contact'
  | 'about'
  | 'demo-booking';

/* ===== PORTAL TYPES ===== */
export type PortalType =
  | 'merchant'
  | 'rider'
  | 'customer'
  | 'super-admin'
  | 'hub'
  | 'warehouse'
  | 'franchise'
  | 'finance'
  | 'hrm'
  | 'crm'
  | 'call-center'
  | 'support'
  | 'ai-command'
  | 'bi'
  | 'security'
  | 'developer-portal';

/* ===== APP STATE ===== */
interface AppState {
  // View mode
  viewMode: 'public' | 'portal';

  // Public navigation
  currentPage: PublicPage;
  previousPage: PublicPage | null;
  navigate: (page: PublicPage) => void;
  goBack: () => void;

  // Auth & Portal
  isLoggedIn: boolean;
  activePortal: PortalType | null;
  portalModule: string;
  userName: string;
  userPhone: string;
  login: (portal: PortalType, name: string, phone: string) => void;
  logout: () => void;
  setPortalModule: (module: string) => void;

  // UI State
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // View
  viewMode: 'public',

  // Public nav
  currentPage: 'home',
  previousPage: null,
  navigate: (page) =>
    set((state) => ({
      viewMode: 'public',
      previousPage: state.currentPage,
      currentPage: page,
    })),
  goBack: () =>
    set((state) => ({
      currentPage: state.previousPage ?? 'home',
      previousPage: 'home',
    })),

  // Auth
  isLoggedIn: false,
  activePortal: null,
  portalModule: 'dashboard',
  userName: '',
  userPhone: '',
  login: (portal, name, phone) =>
    set({
      viewMode: 'portal',
      isLoggedIn: true,
      activePortal: portal,
      portalModule: 'dashboard',
      userName: name,
      userPhone: phone,
      loginModalOpen: false,
    }),
  logout: () =>
    set({
      viewMode: 'public',
      isLoggedIn: false,
      activePortal: null,
      portalModule: 'dashboard',
      userName: '',
      userPhone: '',
      currentPage: 'home',
    }),
  setPortalModule: (module) => set({ portalModule: module }),

  // UI
  loginModalOpen: false,
  setLoginModalOpen: (open) => set({ loginModalOpen: open }),
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));

/* ===== BACKWARDS COMPAT ===== */
export const useNavigation = {
  getState: () => {
    const s = useAppStore.getState();
    return {
      currentPage: s.currentPage,
      navigate: s.navigate,
      goBack: s.goBack,
    };
  },
  subscribe: (listener: () => void) => useAppStore.subscribe(listener),
};

export type PageId = PublicPage;

/* ===== PAGE META ===== */
export const pageMeta: Record<PublicPage, { label: string; labelEn: string; description: string }> = {
  home: { label: 'হোম', labelEn: 'Home', description: 'বাংলাদেশের #১ AI-পাওয়ার্ড লজিস্টিকস প্ল্যাটফর্ম' },
  merchant: { label: 'মার্চেন্ট সলিউশন', labelEn: 'Merchant', description: 'ই-কমার্স মার্চেন্টদের জন্য সম্পূর্ণ কুরিয়ার সমাধান' },
  enterprise: { label: 'এন্টারপ্রাইজ', labelEn: 'Enterprise', description: 'কর্পোরেট গ্রাহকদের জন্য কাস্টম লজিস্টিকস সলিউশন' },
  pricing: { label: 'প্রাইসিং', labelEn: 'Pricing', description: 'সকল ডেলিভারি সার্ভিসের বিস্তারিত মূল্য' },
  coverage: { label: 'কভারেজ', labelEn: 'Coverage', description: '৬৪ জেলায় সম্পূর্ণ কভারেজ' },
  blog: { label: 'ব্লগ', labelEn: 'Blog', description: 'লজিস্টিকস সংক্রান্ত আপডেট ও আর্টিকেল' },
  career: { label: 'ক্যারিয়ার', labelEn: 'Career', description: 'নাগাদফাস্টে যোগ দিন, আপনার ক্যারিয়ার গড়ুন' },
  developer: { label: 'ডেভেলপার API', labelEn: 'Developer API', description: 'API ডকুমেন্টেশন ও ইন্টিগ্রেশন গাইড' },
  calculator: { label: 'শিপিং ক্যালকুলেটর', labelEn: 'Calculator', description: 'আপনার পার্সেলের খরচ হিসাব করুন' },
  investor: { label: 'ইনভেস্টর', labelEn: 'Investor', description: 'কোম্পানির আর্থিক তথ্য ও বিনিয়োগ সুযোগ' },
  contact: { label: 'যোগাযোগ', labelEn: 'Contact', description: 'আমাদের সাথে যোগাযোগ করুন' },
  about: { label: 'আমাদের সম্পর্কে', labelEn: 'About', description: 'নাগাদফাস্টের গল্প, মিশন ও ভিশন' },
  'demo-booking': { label: 'ডেমো বুকিং', labelEn: 'Demo Booking', description: 'ফ্রি ডেমো বুকিং করুন' },
};

/* ===== PORTAL META ===== */
export const portalMeta: Record<PortalType, { label: string; labelEn: string; color: string; icon: string }> = {
  merchant: { label: 'মার্চেন্ট পোর্টাল', labelEn: 'Merchant Portal', color: '#F26522', icon: 'Store' },
  rider: { label: 'রাইডার পোর্টাল', labelEn: 'Rider Portal', color: '#16A34A', icon: 'Bike' },
  customer: { label: 'কাস্টমার পোর্টাল', labelEn: 'Customer Portal', color: '#0891B2', icon: 'User' },
  'super-admin': { label: 'সুপার অ্যাডমিন', labelEn: 'Super Admin', color: '#EF4444', icon: 'ShieldCheck' },
  hub: { label: 'হাব পোর্টাল', labelEn: 'Hub Portal', color: '#8B5CF6', icon: 'Warehouse' },
  warehouse: { label: 'ওয়্যারহাউস পোর্টাল', labelEn: 'Warehouse Portal', color: '#D97706', icon: 'Package' },
  franchise: { label: 'ফ্র্যাঞ্চাইজি পোর্টাল', labelEn: 'Franchise Portal', color: '#059669', icon: 'Building2' },
  finance: { label: 'ফাইন্যান্স ERP', labelEn: 'Finance ERP', color: '#0EA5E9', icon: 'DollarSign' },
  hrm: { label: 'HRM পোর্টাল', labelEn: 'HRM Portal', color: '#EC4899', icon: 'Users' },
  crm: { label: 'CRM সিস্টেম', labelEn: 'CRM System', color: '#F59E0B', icon: 'HeartHandshake' },
  'call-center': { label: 'কল সেন্টার', labelEn: 'Call Center', color: '#6366F1', icon: 'Headphones' },
  support: { label: 'সাপোর্ট পোর্টাল', labelEn: 'Support Portal', color: '#14B8A6', icon: 'LifeBuoy' },
  'ai-command': { label: 'AI কমান্ড সেন্টার', labelEn: 'AI Command Center', color: '#A855F7', icon: 'Brain' },
  bi: { label: 'BI কমান্ড সেন্টার', labelEn: 'BI Command Center', color: '#3B82F6', icon: 'BarChart3' },
  security: { label: 'সিকিউরিটি সেন্টার', labelEn: 'Security Center', color: '#DC2626', icon: 'Lock' },
  'developer-portal': { label: 'ডেভেলপার পোর্টাল', labelEn: 'Developer Portal', color: '#64748B', icon: 'Code2' },
};

/* ===== PORTAL SIDEBAR STRUCTURES ===== */
export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  badge?: string;
  badgeColor?: string;
  children?: SidebarItem[];
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export const portalSidebars: Record<PortalType, SidebarGroup[]> = {
  merchant: [
    { title: 'বিক্রয় ও অর্ডার', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'oms', label: 'অর্ডার ম্যানেজমেন্ট', icon: 'ShoppingCart', badge: '২৪' },
      { id: 'inventory', label: 'ইনভেন্টরি', icon: 'Package' },
    ]},
    { title: 'লজিস্টিক্স', items: [
      { id: 'dispatch', label: 'কুরিয়ার ডিসপ্যাচ', icon: 'Truck' },
      { id: 'fulfillment', label: 'ফুলফিলমেন্ট', icon: 'Box' },
      { id: 'labels', label: 'লেবেল প্রিন্ট', icon: 'Printer' },
      { id: 'bypass', label: 'বাইপাস বুকিং', icon: 'Zap' },
      { id: 'analog', label: 'অ্যানালগ বুকিং', icon: 'FileText' },
    ]},
    { title: 'গ্রোথ', items: [
      { id: 'crm', label: 'CRM + AI কল সেন্টার', icon: 'PhoneCall', badge: 'AI', badgeColor: 'bg-purple-500' },
      { id: 'marketing', label: 'মার্কেটিং হাব', icon: 'Megaphone' },
      { id: 'website-builder', label: 'ওয়েবসাইট বিল্ডার', icon: 'Globe', badge: 'AI', badgeColor: 'bg-purple-500' },
      { id: 'nagadmart', label: 'NagadMart শপ', icon: 'ShoppingBag' },
    ]},
    { title: 'অর্থ', items: [
      { id: 'finance', label: 'COD ওয়ালেট', icon: 'Wallet', badge: '৳৫২,৩০০' },
      { id: 'billing', label: 'বিলিং', icon: 'Receipt' },
    ]},
    { title: 'সিস্টেম', items: [
      { id: 'team', label: 'টিম ম্যানেজমেন্ট', icon: 'Users' },
      { id: 'automation', label: 'অটোমেশন', icon: 'Bot', badge: 'AI', badgeColor: 'bg-purple-500' },
      { id: 'integrations', label: 'ইন্টিগ্রেশন্স', icon: 'Puzzle' },
      { id: 'settings', label: 'সেটিংস', icon: 'Settings' },
      { id: 'kyc', label: 'KYC', icon: 'ShieldCheck' },
    ]},
  ],
  rider: [
    { title: 'প্রধান', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'routes', label: 'রুট ও টাস্ক', icon: 'Map' },
      { id: 'bell-scan', label: 'বেল স্ক্যান', icon: 'ScanLine' },
      { id: 'otp', label: 'OTP ভেরিফিকেশন', icon: 'KeyRound' },
    ]},
    { title: 'আয়', items: [
      { id: 'wallet', label: 'ওয়ালেট', icon: 'Wallet', badge: '৳৮,৪৫০' },
      { id: 'earnings', label: 'আয়ের বিবরণ', icon: 'TrendingUp' },
      { id: 'leaderboard', label: 'লিডারবোর্ড', icon: 'Trophy' },
    ]},
    { title: 'অ্যাকাউন্ট', items: [
      { id: 'attendance', label: 'এটেন্ডেন্স', icon: 'CalendarCheck' },
      { id: 'referral', label: 'মার্চেন্ট রেফারেল', icon: 'UserPlus' },
      { id: 'profile', label: 'প্রোফাইল', icon: 'User' },
    ]},
  ],
  customer: [
    { title: 'প্রধান', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'track', label: 'পার্সেল ট্র্যাকিং', icon: 'MapPin' },
      { id: 'orders', label: 'আমার অর্ডার', icon: 'Package' },
    ]},
    { title: 'পেমেন্ট', items: [
      { id: 'wallet', label: 'ডিজিটাল ওয়ালেট', icon: 'Wallet' },
      { id: 'transactions', label: 'ট্রানজেকশন', icon: 'ArrowLeftRight' },
    ]},
    { title: 'সাপোর্ট', items: [
      { id: 'disputes', label: 'ডিসপিউট/রিটার্ন', icon: 'AlertTriangle' },
      { id: 'help', label: 'সাহায্য', icon: 'HelpCircle' },
      { id: 'profile', label: 'প্রোফাইল', icon: 'User' },
    ]},
  ],
  'super-admin': [
    { title: 'অপারেশনস', items: [
      { id: 'overview', label: 'অপারেশনস ওভারভিউ', icon: 'Activity' },
      { id: 'live-gps', label: 'লাইভ GPS ম্যাপ', icon: 'Map' },
      { id: 'merchants', label: 'মার্চেন্ট ম্যানেজমেন্ট', icon: 'Store' },
      { id: 'riders', label: 'রাইডার ম্যানেজমেন্ট', icon: 'Bike' },
      { id: 'hubs', label: 'হাব ম্যানেজমেন্ট', icon: 'Warehouse' },
      { id: 'franchises', label: 'ফ্র্যাঞ্চাইজি', icon: 'Building2' },
    ]},
    { title: 'ফাইন্যান্স', items: [
      { id: 'finance-override', label: 'ফাইন্যান্স ওভাররাইড', icon: 'DollarSign' },
      { id: 'settlements', label: 'সেটেলমেন্ট', icon: 'Receipt' },
    ]},
    { title: 'AI ও ইন্টেলিজেন্স', items: [
      { id: 'ai-control', label: 'AI ইঞ্জিন কন্ট্রোল', icon: 'Brain', badge: '১৭+', badgeColor: 'bg-purple-500' },
      { id: 'workflow-studio', label: 'ওয়ার্কফ্লো স্টুডিও', icon: 'Workflow', badge: 'AI', badgeColor: 'bg-purple-500' },
      { id: 'digital-twin', label: 'ডিজিটাল টুইন', icon: 'Copy', badge: 'AI', badgeColor: 'bg-purple-500' },
    ]},
    { title: 'সিস্টেম', items: [
      { id: 'security', label: 'সিকিউরিটি', icon: 'Shield' },
      { id: 'infra', label: 'ইনফ্রাস্ট্রাকচার', icon: 'Server' },
      { id: 'config', label: 'কনফিগারেশন', icon: 'Settings2' },
      { id: 'audit', label: 'অডিট লগ', icon: 'FileSearch' },
    ]},
  ],
  hub: [
    { title: 'অপারেশনস', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'incoming', label: 'ইনকামিং স্ক্যান', icon: 'PackageSearch' },
      { id: 'sorting', label: 'সর্টিং সিস্টেম', icon: 'Grid3x3' },
      { id: 'assignment', label: 'রাইডার অ্যাসাইনমেন্ট', icon: 'UserCheck' },
    ]},
    { title: 'ম্যানেজমেন্ট', items: [
      { id: 'cod', label: 'COD ম্যানেজমেন্ট', icon: 'Banknote' },
      { id: 'returns', label: 'রিটার্ন প্রসেসিং', icon: 'RotateCcw' },
      { id: 'inter-hub', label: 'ইন্টার-হাব ট্রান্সফার', icon: 'ArrowRightLeft' },
      { id: 'belts', label: 'বেল ম্যানেজমেন্ট', icon: 'Boxes' },
    ]},
  ],
  warehouse: [
    { title: 'ইনভেন্টরি', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'receiving', label: 'রিসিভিং', icon: 'PackagePlus' },
      { id: 'putaway', label: 'পুটঅ্যাওয়ে', icon: 'ArrowDownToLine' },
      { id: 'picking', label: 'পিকিং', icon: 'Hand' },
      { id: 'bell-storage', label: 'বেল স্টোরেজ', icon: 'Box' },
    ]},
  ],
  franchise: [
    { title: 'ফ্র্যাঞ্চাইজি', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'operations', label: 'অপারেশনস', icon: 'Activity' },
      { id: 'revenue', label: 'রেভিনিউ শেয়ার', icon: 'PieChart' },
      { id: 'performance', label: 'পারফরম্যান্স', icon: 'TrendingUp' },
    ]},
  ],
  finance: [
    { title: 'ফাইন্যান্স', items: [
      { id: 'dashboard', label: 'রেভিনিউ ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'cod', label: 'COD ম্যানেজমেন্ট', icon: 'Banknote' },
      { id: 'merchant-settlement', label: 'মার্চেন্ট সেটেলমেন্ট', icon: 'Store' },
      { id: 'franchise-settlement', label: 'ফ্র্যাঞ্চাইজি সেটেলমেন্ট', icon: 'Building2' },
      { id: 'rider-commission', label: 'রাইডার কমিশন', icon: 'Bike' },
      { id: 'payroll', label: 'পে-রোল', icon: 'Users' },
    ]},
    { title: 'অ্যাকাউন্টিং', items: [
      { id: 'ledger', label: 'জেনারেল লেজার', icon: 'BookOpen' },
      { id: 'vat', label: 'VAT/AIT', icon: 'Percent' },
      { id: 'banking', label: 'ব্যাংকিং', icon: 'Landmark' },
      { id: 'audit', label: 'অডিট ট্রেইল', icon: 'FileSearch' },
    ]},
  ],
  hrm: [
    { title: 'HR', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'recruitment', label: 'রিক্রুটমেন্ট', icon: 'UserPlus' },
      { id: 'employees', label: 'কর্মী তালিকা', icon: 'Users' },
      { id: 'payroll', label: 'পে-রোল', icon: 'Banknote' },
      { id: 'attendance', label: 'এটেন্ডেন্স', icon: 'CalendarCheck' },
      { id: 'leave', label: 'ছুটি ম্যানেজমেন্ট', icon: 'CalendarOff' },
    ]},
  ],
  crm: [
    { title: 'CRM', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'leads', label: 'লিড ম্যানেজমেন্ট', icon: 'Target' },
      { id: 'merchants', label: 'মার্চেন্ট রিলেশন', icon: 'Store' },
      { id: 'customers', label: 'কাস্টমার ৩৬০', icon: 'User' },
      { id: 'campaigns', label: 'ক্যাম্পেইন', icon: 'Megaphone' },
    ]},
  ],
  'call-center': [
    { title: 'কল সেন্টার', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'calls', label: 'সক্রিয় কল', icon: 'Phone' },
      { id: 'ai-monitor', label: 'AI কল মনিটর', icon: 'Brain', badge: 'AI', badgeColor: 'bg-purple-500' },
      { id: 'queue', label: 'কল কিউ', icon: 'List' },
      { id: 'agents', label: 'এজেন্ট', icon: 'Headphones' },
    ]},
  ],
  support: [
    { title: 'সাপোর্ট', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'tickets', label: 'টিকেট', icon: 'Ticket' },
      { id: 'chat', label: 'লাইভ চ্যাট', icon: 'MessageCircle' },
      { id: 'knowledge', label: 'নলেজ বেস', icon: 'BookOpen' },
    ]},
  ],
  'ai-command': [
    { title: 'AI মডিউল', items: [
      { id: 'dashboard', label: 'কমান্ড সেন্টার', icon: 'LayoutDashboard' },
      { id: 'fraud', label: 'ফেক অর্ডার ডিটেকশন', icon: 'ShieldAlert' },
      { id: 'voice-agent', label: 'ভয়েস এজেন্ট', icon: 'Mic' },
      { id: 'route-opt', label: 'রুট অপ্টিমাইজেশন', icon: 'Route' },
      { id: 'forecasting', label: 'ফোরকাস্টিং', icon: 'TrendingUp' },
      { id: 'recommendation', label: 'রেকমেন্ডেশন', icon: 'Sparkles' },
      { id: 'sentiment', label: 'সেন্টিমেন্ট', icon: 'Heart' },
      { id: 'bot-protection', label: 'বট প্রোটেকশন', icon: 'Bot' },
      { id: 'support-ai', label: 'সাপোর্ট AI', icon: 'HelpCircle' },
      { id: 'zone-demand', label: 'জোন ডিমান্ড', icon: 'MapPinned' },
      { id: 'workflows', label: 'ওয়ার্কফ্লো', icon: 'Workflow' },
    ]},
  ],
  bi: [
    { title: 'BI', items: [
      { id: 'dashboard', label: 'অ্যানালিটিক্স', icon: 'LayoutDashboard' },
      { id: 'sales', label: 'সেলস রিপোর্ট', icon: 'BarChart3' },
      { id: 'operations', label: 'অপারেশন রিপোর্ট', icon: 'Activity' },
      { id: 'finance', label: 'ফাইন্যান্স রিপোর্ট', icon: 'PieChart' },
      { id: 'dashboards', label: 'কাস্টম ড্যাশবোর্ড', icon: 'Gauge' },
    ]},
  ],
  security: [
    { title: 'সিকিউরিটি', items: [
      { id: 'dashboard', label: 'সিকিউরিটি ওভারভিউ', icon: 'LayoutDashboard' },
      { id: 'rbac', label: 'RBAC', icon: 'Shield' },
      { id: 'kyc', label: 'KYC/AML', icon: 'ShieldCheck' },
      { id: 'api-keys', label: 'API কী', icon: 'Key' },
      { id: 'audit', label: 'অডিট লগ', icon: 'FileSearch' },
      { id: 'incidents', label: 'ইনসিডেন্ট', icon: 'AlertTriangle' },
    ]},
  ],
  'developer-portal': [
    { title: 'ডেভেলপার', items: [
      { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: 'LayoutDashboard' },
      { id: 'api-docs', label: 'API ডকুমেন্টেশন', icon: 'FileCode' },
      { id: 'sdk', label: 'SDK', icon: 'Package' },
      { id: 'webhooks', label: 'ওয়েবহুক', icon: 'Webhook' },
      { id: 'sandbox', label: 'স্যান্ডবক্স', icon: 'FlaskConical' },
      { id: 'api-keys', label: 'API কী ম্যানেজমেন্ট', icon: 'Key' },
      { id: 'logs', label: 'API লগ', icon: 'ScrollText' },
    ]},
  ],
};