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
} from 'lucide-react';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const portals = [
  {
    value: 'merchant',
    label: 'মার্চেন্ট',
    icon: Store,
    color: 'text-orange-500',
    hex: '#F97316',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    value: 'rider',
    label: 'রাইডার',
    icon: Bike,
    color: 'text-emerald-500',
    hex: '#10B981',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    value: 'customer',
    label: 'কাস্টমার',
    icon: User,
    color: 'text-blue-500',
    hex: '#3B82F6',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    value: 'admin',
    label: 'অ্যাডমিন',
    icon: ShieldCheck,
    color: 'text-red-500',
    hex: '#EF4444',
    gradient: 'from-red-500 to-rose-500',
  },
];

export default function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const [activePortal, setActivePortal] = useState('merchant');
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const currentPortal = portals.find((p) => p.value === activePortal)!;

  const validatePhone = useCallback(() => {
    if (!phone.trim()) return 'ফোন নম্বর আবশ্যক';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 11) return 'সঠিক ফোন নম্বর দিন';
    return '';
  }, [phone]);

  const validateEmail = useCallback(() => {
    if (!email.trim()) return 'ইমেইল আবশ্যক';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return 'সঠিক ইমেইল ঠিকানা দিন';
    return '';
  }, [email]);

  const validatePassword = useCallback(() => {
    if (!password) return 'পাসওয়ার্ড আবশ্যক';
    if (password.length < 6) return 'পাসওয়ার্ড কমপক্ষে ৬ সংখ্যার হতে হবে';
    return '';
  }, [password]);

  const validateOtp = useCallback(() => {
    if (!otp || otp.length < 4) return '৪ সংখ্যার OTP কোড দিন';
    return '';
  }, [otp]);

  const handleSendOtp = () => {
    const err = validatePhone();
    if (err) {
      setErrors((prev) => ({ ...prev, phone: err }));
      return;
    }
    setErrors({});
    setOtpSent(true);
    toast.success('OTP পাঠানো হয়েছে', {
      description: 'আপনার ফোনে ৪ সংখ্যার কোড পাঠানো হয়েছে',
    });
  };

  const handleEmailLogin = () => {
    const emailErr = validateEmail();
    const passErr = validatePassword();
    const newErrors: Record<string, string> = {};
    if (emailErr) newErrors.email = emailErr;
    if (passErr) newErrors.password = passErr;
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('সফলভাবে লগইন হয়েছে!', {
        description: `${currentPortal.label} পোর্টালে স্বাগতম`,
      });
      onOpenChange(false);
      resetForm();
    }, 1500);
  };

  const handleOtpLogin = () => {
    const otpErr = validateOtp();
    if (otpErr) {
      setErrors((prev) => ({ ...prev, otp: otpErr }));
      return;
    }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('সফলভাবে লগইন হয়েছে!', {
        description: `${currentPortal.label} পোর্টালে স্বাগতম`,
      });
      onOpenChange(false);
      resetForm();
    }, 1500);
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

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/[^\d+]/g, '');
    if (!val.startsWith('+880') && val.length > 0) {
      val = '+880' + val.replace(/^(\+880)?/, '');
    }
    setPhone(val);
    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent
        className="max-w-md p-0 overflow-hidden gap-0 rounded-2xl"
        showCloseButton={false}
      >
        {/* Left gradient border accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F26522] via-[#C41E3A] to-[#F26522] z-10" />

        {/* Gradient header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gradient-to-r from-[#F26522] to-[#C41E3A] px-6 pt-6 pb-8 text-white"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20 backdrop-blur-sm">
                {(() => {
                  const IconComp = currentPortal.icon;
                  return <IconComp className="h-4 w-4 text-white" />;
                })()}
              </div>
              <span className="font-bold text-sm">
                {currentPortal.label} পোর্টাল
              </span>
            </div>
            <button
              onClick={() => handleDialogChange(false)}
              className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              aria-label="বন্ধ করুন"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <DialogTitle className="text-xl font-bold text-white leading-tight">
            লগইন করুন
          </DialogTitle>
          <DialogDescription className="text-white/80 text-sm mt-1">
            আপনার নাগাদফাস্ট {currentPortal.label} অ্যাকাউন্টে প্রবেশ করুন
          </DialogDescription>
        </motion.div>

        {/* Portal Tabs */}
        <div className="px-4 pt-4 bg-card">
          <Tabs
            value={activePortal}
            onValueChange={handlePortalChange}
            className="w-full"
          >
            <div className="flex justify-center">
              <TabsList className="bg-muted/60 p-1 rounded-full h-auto">
                {portals.map((portal) => {
                  const IconComp = portal.icon;
                  const isActive = activePortal === portal.value;
                  return (
                    <TabsTrigger
                      key={portal.value}
                      value={portal.value}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all gap-1.5 shadow-none data-[state=active]:shadow-sm ${
                        isActive ? 'text-white' : 'hover:bg-muted'
                      }`}
                      style={isActive ? { backgroundColor: portal.hex } : undefined}
                    >
                      <IconComp className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{portal.label}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </div>

            {/* Phone Login Content */}
            <TabsContent value={activePortal} className="mt-0">
              <div className="px-2 pb-5 pt-4 space-y-4">
                {/* Login method toggle */}
                <div className="flex rounded-xl bg-muted/50 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginMethod('phone');
                      setErrors({});
                    }}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition-all ${
                      loginMethod === 'phone'
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Phone className="h-4 w-4" />
                    ফোন নম্বর
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginMethod('email');
                      setErrors({});
                    }}
                    className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium transition-all ${
                      loginMethod === 'email'
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    ইমেইল
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {loginMethod === 'phone' ? (
                    <motion.div
                      key="phone-form"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      {/* Phone Input */}
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">
                          ফোন নম্বর
                        </Label>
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
                            onChange={handlePhoneChange}
                            className="pl-[7.5rem]"
                            disabled={otpSent}
                          />
                        </div>
                        {errors.phone && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-destructive"
                          >
                            {errors.phone}
                          </motion.p>
                        )}
                      </div>

                      {/* OTP Section */}
                      <AnimatePresence mode="wait">
                        {!otpSent ? (
                          <motion.div
                            key="send-otp"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <Button
                              onClick={handleSendOtp}
                              className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E55A1B] hover:to-[#B01934] text-white font-semibold rounded-xl h-11"
                            >
                              OTP পাঠান
                              <ArrowRight className="ml-1 h-4 w-4" />
                            </Button>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="otp-form"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-4"
                          >
                            <div className="space-y-2">
                              <Label className="text-sm font-medium">
                                OTP কোড যাচাই করুন
                              </Label>
                              <div className="flex justify-center">
                                <InputOTP
                                  maxLength={4}
                                  value={otp}
                                  onChange={(val) => {
                                    setOtp(val);
                                    if (errors.otp)
                                      setErrors((prev) => ({
                                        ...prev,
                                        otp: '',
                                      }));
                                  }}
                                  containerClassName="gap-3"
                                >
                                  <InputOTPGroup>
                                    <InputOTPSlot index={0} className="h-12 w-12 text-lg rounded-xl" />
                                    <InputOTPSlot index={1} className="h-12 w-12 text-lg rounded-xl" />
                                    <InputOTPSlot index={2} className="h-12 w-12 text-lg rounded-xl" />
                                    <InputOTPSlot index={3} className="h-12 w-12 text-lg rounded-xl" />
                                  </InputOTPGroup>
                                </InputOTP>
                              </div>
                              {errors.otp && (
                                <motion.p
                                  initial={{ opacity: 0, y: -4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="text-xs text-destructive text-center"
                                >
                                  {errors.otp}
                                </motion.p>
                              )}
                              <p className="text-xs text-muted-foreground text-center">
                                কোড পাননি?{' '}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOtp('');
                                    toast.info('OTP পুনরায় পাঠানো হয়েছে');
                                  }}
                                  className="text-primary font-semibold hover:underline"
                                >
                                  পুনরায় পাঠান
                                </button>
                              </p>
                            </div>

                            <Button
                              onClick={handleOtpLogin}
                              disabled={loading || otp.length < 4}
                              className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E55A1B] hover:to-[#B01934] text-white font-semibold rounded-xl h-11 disabled:opacity-60"
                            >
                              {loading ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  যাচাই হচ্ছে...
                                </>
                              ) : (
                                <>
                                  <CheckCircle2 className="mr-2 h-4 w-4" />
                                  যাচাই করুন
                                </>
                              )}
                            </Button>

                            <button
                              type="button"
                              onClick={() => {
                                setOtpSent(false);
                                setOtp('');
                              }}
                              className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center"
                            >
                              ← ফোন নম্বর পরিবর্তন করুন
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="email-form"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      {/* Email Input */}
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium">
                          ইমেইল ঠিকানা
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="example@email.com"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email)
                                setErrors((prev) => ({ ...prev, email: '' }));
                            }}
                            className="pl-10"
                          />
                        </div>
                        {errors.email && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-destructive"
                          >
                            {errors.email}
                          </motion.p>
                        )}
                      </div>

                      {/* Password Input */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label
                            htmlFor="password"
                            className="text-sm font-medium"
                          >
                            পাসওয়ার্ড
                          </Label>
                          <button
                            type="button"
                            className="text-xs text-primary hover:underline font-medium"
                          >
                            পাসওয়ার্ড ভুলে গেছেন?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              if (errors.password)
                                setErrors((prev) => ({
                                  ...prev,
                                  password: '',
                                }));
                            }}
                            className="pl-10 pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label={
                              showPassword
                                ? 'পাসওয়ার্ড লুকান'
                                : 'পাসওয়ার্ড দেখুন'
                            }
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        {errors.password && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-destructive"
                          >
                            {errors.password}
                          </motion.p>
                        )}
                      </div>

                      {/* Login Button */}
                      <Button
                        onClick={handleEmailLogin}
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E55A1B] hover:to-[#B01934] text-white font-semibold rounded-xl h-11 disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            লগইন হচ্ছে...
                          </>
                        ) : (
                          <>
                            লগইন করুন
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Create Account */}
                <div className="pt-2 border-t border-border">
                  <p className="text-center text-sm text-muted-foreground">
                    অ্যাকাউন্ট নেই?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        toast.info('রেজিস্ট্রেশন পেজ শীঘ্রই আসছে!');
                      }}
                      className="text-primary font-semibold hover:underline"
                    >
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