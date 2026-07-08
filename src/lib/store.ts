import { create } from 'zustand';

export type PageId =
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
  | 'about';

interface NavigationState {
  currentPage: PageId;
  previousPage: PageId | null;
  navigate: (page: PageId) => void;
  goBack: () => void;
}

export const useNavigation = create<NavigationState>((set) => ({
  currentPage: 'home',
  previousPage: null,
  navigate: (page) =>
    set((state) => ({
      previousPage: state.currentPage,
      currentPage: page,
    })),
  goBack: () =>
    set((state) => ({
      currentPage: state.previousPage ?? 'home',
      previousPage: 'home',
    })),
}));

export const pageMeta: Record<
  PageId,
  { label: string; labelEn: string; description: string }
> = {
  home: { label: 'হোম', labelEn: 'Home', description: '' },
  merchant: {
    label: 'মার্চেন্ট সলিউশন',
    labelEn: 'Merchant',
    description: 'ই-কমার্স মার্চেন্টদের জন্য সম্পূর্ণ কুরিয়ার সমাধান',
  },
  enterprise: {
    label: 'এন্টারপ্রাইজ',
    labelEn: 'Enterprise',
    description: 'কর্পোরেট গ্রাহকদের জন্য কাস্টম লজিস্টিকস সলিউশন',
  },
  pricing: {
    label: 'প্রাইসিং',
    labelEn: 'Pricing',
    description: 'সকল ডেলিভারি সার্ভিসের বিস্তারিত মূল্য',
  },
  coverage: {
    label: 'কভারেজ',
    labelEn: 'Coverage',
    description: '৬৪ জেলায় সম্পূর্ণ কভারেজ',
  },
  blog: {
    label: 'ব্লগ',
    labelEn: 'Blog',
    description: 'লজিস্টিকস সংক্রান্ত আপডেট ও আর্টিকেল',
  },
  career: {
    label: 'ক্যারিয়ার',
    labelEn: 'Career',
    description: 'নাগাদফাস্টে যোগ দিন, আপনার ক্যারিয়ার গড়ুন',
  },
  developer: {
    label: 'ডেভেলপার API',
    labelEn: 'Developer API',
    description: 'API ডকুমেন্টেশন ও ইন্টিগ্রেশন গাইড',
  },
  calculator: {
    label: 'শিপিং ক্যালকুলেটর',
    labelEn: 'Calculator',
    description: 'আপনার পার্সেলের খরচ হিসাব করুন',
  },
  investor: {
    label: 'ইনভেস্টর',
    labelEn: 'Investor',
    description: 'কোম্পানির আর্থিক তথ্য ও বিনিয়োগ সুযোগ',
  },
  contact: {
    label: 'যোগাযোগ',
    labelEn: 'Contact',
    description: 'আমাদের সাথে যোগাযোগ করুন',
  },
  about: {
    label: 'আমাদের সম্পর্কে',
    labelEn: 'About',
    description: 'নাগাদফাস্টের গল্প, মিশন ও ভিশন',
  },
};