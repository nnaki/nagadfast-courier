'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Store,
  Bike,
  User,
  ShieldCheck,
  Phone,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  Warehouse,
  DollarSign,
  Brain,
  Headphones,
  Building2,
  Package,
  BarChart3,
  Lock as ShieldLock,
  Code2,
  HeartHandshake,
  Users,
  LifeBuoy,
  FileSearch,
} from 'lucide-react';
import { useAppStore, type PortalType } from '@/lib/store';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const mainPortals = [
  { value: 'merchant', label: 'মার্চেন্ট', icon: Store, color: '#F26522' },
  { value: 'rider', label: 'রাইডার', icon: Bike, color: '#16A34A' },
  { value: 'customer', label: 'কাস্টমার', icon: User, color: '#0891B2' },
  { value: 'super-admin', label: 'অ্যাডমিন', icon: ShieldCheck, color: '#EF4444' },
];

const internalPortals = [
  { value: 'hub', label: 'হাব', icon: Warehouse, color: '#8B5CF6' },
  { value: 'warehouse', label: 'ওয়্যারহাউস', icon: Package, color: '#D97706' },
  { value: 'franchise', label: 'ফ্র্যাঞ্চাইজি', icon: Building2, color: '#059669' },
  { value: 'finance', label: 'ফাইন্যান্স', icon: DollarSign, color: '#0EA5E9' },
  { value: 'hrm', label: 'HRM', icon: Users, color: '#EC4899' },
  { value: 'crm', label: 'CRM', icon: HeartHandshake, color: '#F59E0B' },
  { value: 'call-center', label: 'কল সেন্টার', icon: Headphones, color: '#6366F1' },
  { value: 'support', label: 'সাপোর্ট', icon: LifeBuoy, color: '#14B8A6' },
  { value: 'ai-command', label: 'AI কমান্ড', icon: Brain, color: '#A855F7' },
  { value: 'bi', label: 'BI', icon: BarChart3, color: '#3B82F6' },
  { value: 'security', label: 'সিকিউরিটি', icon: ShieldLock, color: '#DC2626' },
  { value: 'developer-portal', label: 'ডেভেলপার', icon: Code2, color: '#64748B' },
];

export default function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const [activePortal, setActivePortal] = useState<string>('merchant');
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showInternal, setShowInternal] = useState(false);

  const login = useAppStore((s) => s.login);

  const allPortals = showInternal ? [...mainPortals, ...internalPortals] : mainPortals;
  const currentPortalInfo = allPortals.find((p) => p.value === activePortal);

  const handleSendOtp = () => {
    if (!phone.trim() || phone.replace(/\D/g, '').length < 11) {
      setErrors((prev) => ({ ...prev, phone: 'সঠিক ফোন নম্বর দিন' }));
      return;
    }
    setErrors({});
    setOtpSent(true);
    toast.success('OTP পাঠানো হয়েছে');
  };

  const handleLogin = () => {
    if (loginMethod === 'phone') {
      if (!otp || otp.length < 4) {
        setErrors((prev) => ({ ...prev, otp: '৪ সংখ্যার OTP কোড দিন' }));
        return;
      }
    } else {
      const errs: Record<string, string> = {};
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'সঠিক ইমেইল দিন';
      if (!password || password.length < 6) errs.password = 'পাসওয়ার্ড কমপক্ষে ৬ সংখ্যার';
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }

    setLoading(true);
    setTimeout(() => {
      const userName = name || (loginMethod === 'email' ? email.split('@')[0] : 'ব্যবহারকারী');
      login(activePortal as PortalType, userName, phone || email);
      setLoading(false);
      toast.success(`${currentPortalInfo?.label || 'পোর্টাল'} পোর্টালে স্বাগতম!`);
    }, 1200);
  };

  const resetForm = () => {
    setPhone('');
    setEmail('');
    setPassword('');
    setOtp('');
    setOtpSent(false);
    setErrors({});
    setLoading(false);
  };

  const handlePortalChange = (value: string) => {
    setActivePortal(value);
    resetForm();
  };

  const handleDialogChange = (isOpen: boolean) => {
    if (!isOpen) resetForm();
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden gap-0 rounded-2xl">
        {/* Left gradient accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F26522] via-[#C41E3A] to-[#F26522] z-10" />

        {/* Gradient header */}
        <div className="relative bg-gradient-to-r from-[#F26522] to-[#C41E3A] px-6 pt-6 pb-8 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20 backdrop-blur-sm">
                {currentPortalInfo && <currentPortalInfo.icon className="h-4 w-4 text-white" />}
              </div>
              <span className="font-bold text-sm">
                {currentPortalInfo?.label || 'পোর্টাল'} পোর্টাল
              </span>
            </div>
            <button
              onClick={() => handleDialogChange(false)}
              className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              aria-label="বন্ধ করুন"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <DialogTitle className="text-xl font-bold text-white leading-tight">লগইন করুন</DialogTitle>
          <DialogDescription className="text-white/80 text-sm mt-1">
            আপনার <span style={{ color: '#F26522' }}>নগদ</span><span style={{ color: '#C41E3A' }}>ফাস্ট</span> {currentPortalInfo?.label || ''} অ্যাকাউন্টে প্রবেশ করুন
          </DialogDescription>
        </div>

        {/* Portal Selection */}
        <div className="px-4 pt-4 bg-card">
          <div className="mb-3">
            <Select value={activePortal} onValueChange={handlePortalChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <div className="px-2 py-1.5 text-xs font-bold text-muted-foreground">প্রধান পোর্টাল</div>
                {mainPortals.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    <div className="flex items-center gap-2">
                      <p.icon className="h-4 w-4" style={{ color: p.color }} />
                      <span>{p.label} পোর্টাল</span>
                    </div>
                  </SelectItem>
                ))}
                <div className="px-2 py-1.5 text-xs font-bold text-muted-foreground mt-1">ইন্টারনাল পোর্টাল</div>
                {internalPortals.map((p) => (
                  <SelectItem key={p.value} value={p.value}>
                    <div className="flex items-center gap-2">
                      <p.icon className="h-4 w-4" style={{ color: p.color }} />
                      <span>{p.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Quick portal tabs for main portals */}
          <Tabs value={mainPortals.find(p => p.value === activePortal)?.value || activePortal} onValueChange={handlePortalChange} className="w-full">
            <div className="flex justify-center mb-2">
              <TabsList className="bg-muted/60 p-1 rounded-full h-auto">
                {mainPortals.map((portal) => {
                  const IconComp = portal.icon;
                  const isActive = activePortal === portal.value;
                  return (
                    <TabsTrigger
                      key={portal.value}
                      value={portal.value}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all gap-1.5 shadow-none data-[state=active]:shadow-sm ${isActive ? 'text-white' : 'hover:bg-muted'}`}
                      style={isActive ? { backgroundColor: portal.color } : undefined}
                    >
                      <IconComp className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{portal.label}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </div>

            <TabsContent value={activePortal} className="mt-0">
              <div className="px-2 pb-5 pt-4 space-y-4">
                {/* Name input */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">নাম</Label>
                  <Input
                    id="name"
                    placeholder="আপনার নাম"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                {/* Login method toggle */}
                <div className="flex rounded-xl bg-muted/50 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => { setLoginMethod('phone'); setErrors({}); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition-all ${loginMethod === 'phone' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    <Phone className="h-4 w-4" />
                    ফোন নম্বর
                  </button>
                  <button
                    type="button"
                    onClick={() => { setLoginMethod('email'); setErrors({}); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition-all ${loginMethod === 'email' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    <Mail className="h-4 w-4" />
                    ইমেইল
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {loginMethod === 'phone' ? (
                    <motion.div key="phone-form" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">ফোন নম্বর</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <div className="absolute left-10 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-sm text-muted-foreground border-r border-border pr-2 mr-1">
                            <span className="text-base">🇧🇩</span>
                            <span className="text-xs font-medium">+880</span>
                          </div>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="১৭XX-XXXXXX"
                            value={phone}
                            onChange={(e) => { setPhone(e.target.value.replace(/[^\d+]/g, '')); if (errors.phone) setErrors((p) => ({ ...p, phone: '' })); }}
                            className="pl-[7.5rem]"
                            disabled={otpSent}
                          />
                        </div>
                        {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                      </div>

                      <AnimatePresence mode="wait">
                        {!otpSent ? (
                          <motion.div key="send-otp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <Button onClick={handleSendOtp} className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E55A1B] hover:to-[#B01934] text-white font-semibold rounded-xl h-11">
                              OTP পাঠান <ArrowRight className="ml-1 h-4 w-4" />
                            </Button>
                          </motion.div>
                        ) : (
                          <motion.div key="otp-form" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
                            <div className="space-y-2">
                              <Label className="text-sm font-medium">OTP কোড যাচাই করুন</Label>
                              <div className="flex justify-center">
                                <InputOTP maxLength={4} value={otp} onChange={(val) => { setOtp(val); if (errors.otp) setErrors((p) => ({ ...p, otp: '' })); }} containerClassName="gap-3">
                                  <InputOTPGroup>
                                    <InputOTPSlot index={0} className="h-12 w-12 text-lg rounded-xl" />
                                    <InputOTPSlot index={1} className="h-12 w-12 text-lg rounded-xl" />
                                    <InputOTPSlot index={2} className="h-12 w-12 text-lg rounded-xl" />
                                    <InputOTPSlot index={3} className="h-12 w-12 text-lg rounded-xl" />
                                  </InputOTPGroup>
                                </InputOTP>
                              </div>
                              {errors.otp && <p className="text-xs text-destructive text-center">{errors.otp}</p>}
                              <p className="text-xs text-muted-foreground text-center">
                                কোড পাননি?{' '}
                                <button type="button" onClick={() => { setOtp(''); toast.info('OTP পুনরায় পাঠানো হয়েছে'); }} className="text-primary font-semibold hover:underline">পুনরায় পাঠান</button>
                              </p>
                            </div>

                            <Button onClick={handleLogin} disabled={loading || otp.length < 4} className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E55A1B] hover:to-[#B01934] text-white font-semibold rounded-xl h-11 disabled:opacity-60">
                              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> যাচাই হচ্ছে...</> : <><CheckCircle2 className="mr-2 h-4 w-4" /> লগইন করুন</>}
                            </Button>

                            <button type="button" onClick={() => { setOtpSent(false); setOtp(''); }} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center">
                              ← ফোন নম্বর পরিবর্তন করুন
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <motion.div key="email-form" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">ইমেইল ঠিকানা</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="email" type="email" placeholder="example@email.com" value={email} onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((p) => ({ ...p, email: '' })); }} className="pl-10" />
                        </div>
                        {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="password" className="text-sm font-medium">পাসওয়ার্ড</Label>
                          <button type="button" className="text-xs text-primary hover:underline font-medium">পাসওয়ার্ড ভুলে গেছেন?</button>
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors((p) => ({ ...p, password: '' })); }} className="pl-10 pr-10" />
                          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" aria-label={showPassword ? 'লুকান' : 'দেখুন'}>
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                        {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                      </div>

                      <Button onClick={handleLogin} disabled={loading} className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E55A1B] hover:to-[#B01934] text-white font-semibold rounded-xl h-11 disabled:opacity-60">
                        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> লগইন হচ্ছে...</> : <>লগইন করুন <ArrowRight className="ml-1 h-4 w-4" /></>}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2 border-t border-border">
                  <p className="text-center text-sm text-muted-foreground">
                    অ্যাকাউন্ট নেই?{' '}
                    <button type="button" onClick={() => toast.info('রেজিস্ট্রেশন শীঘ্রই আসছে!')} className="text-primary font-semibold hover:underline">
                      নতুন অ্যাকাউন্ট তৈরি করুন
                    </button>
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}