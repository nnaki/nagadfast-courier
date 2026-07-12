'use client';

import { KeyRound, CheckCircle2, Clock, XCircle, Smartphone, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '@/components/ui/input-otp';

const kpis = [
  { label: 'আজ ভেরিফাই', value: '১৮', change: '১৫ সফল', icon: KeyRound, bg: 'from-green-500 to-green-600' },
  { label: 'সফল', value: '১৫', change: '৮৩.৩%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'ব্যর্থ', value: '২', change: 'ভুল OTP', icon: XCircle, bg: 'from-red-500 to-red-600' },
  { label: 'এক্সপায়ার্ড', value: '১', change: 'সময় শেষ', icon: Clock, bg: 'from-amber-500 to-amber-600' },
];

const verifications = [
  { id: 'NF-২৪০১১৫', customer: 'আকবর আলী', amount: '৳২,৪৫০', status: 'ভেরিফাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', time: '১০:৩৫ AM' },
  { id: 'NF-২৪০১১৪', customer: 'নাসরিন বেগম', amount: '৳১,৮০০', status: 'ভেরিফাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', time: '১০:২০ AM' },
  { id: 'NF-২৪০১১৩', customer: 'তানভীর হাসান', amount: '৳৩,২০০', status: 'অপেক্ষমান', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', time: '—' },
  { id: 'NF-২৪০১১২', customer: 'শারমিন আক্তার', amount: '৳৯৫০', status: 'ব্যর্থ', statusColor: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', time: '০৯:৫০ AM' },
  { id: 'NF-২৪০১১১', customer: 'রাসেল মিয়া', amount: '৳১,২৫০', status: 'ভেরিফাই হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', time: '০৯:৩০ AM' },
];

export default function OTPVerification() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">OTP ভেরিফিকেশন</h1>
        <p className="text-sm text-muted-foreground mt-1">কাস্টমারের OTP ভেরিফাই করে ডেলিভারি সম্পন্ন করুন</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="overflow-hidden py-0 gap-0">
            <div className={`bg-gradient-to-br ${kpi.bg} px-5 py-4 flex items-center justify-between`}>
              <div>
                <p className="text-white/80 text-xs font-medium">{kpi.label}</p>
                <p className="text-white text-2xl font-bold mt-1">{kpi.value}</p>
              </div>
              <kpi.icon className="text-white/30 size-10" />
            </div>
            <CardContent className="px-5 py-2.5">
              <span className="text-xs text-muted-foreground">{kpi.change}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck size={18} className="text-green-600" />OTP যাচাই
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">পার্সেল আইডি</p>
              <Input defaultValue="NF-২৪০১১৩" readOnly className="bg-muted" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">গ্রাহক</p>
              <div className="p-3 rounded-lg border bg-muted/30">
                <p className="font-medium text-sm">তানভীর হাসান</p>
                <p className="text-xs text-muted-foreground">০১৯১৫-৬৭৮৯০১</p>
                <p className="text-sm font-medium mt-1">COD: ৳৩,২০০</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">OTP লিখুন</p>
              <div className="flex justify-center">
                <InputOTP maxLength={4}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className="size-12" />
                    <InputOTPSeparator />
                    <InputOTPSlot index={1} className="size-12" />
                    <InputOTPSeparator />
                    <InputOTPSlot index={2} className="size-12" />
                    <InputOTPSeparator />
                    <InputOTPSlot index={3} className="size-12" />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>
            <Button className="w-full bg-green-600 hover:bg-green-700">
              <CheckCircle2 size={16} className="mr-1.5" />ভেরিফাই করুন
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">আজকের ভেরিফিকেশন</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {verifications.map((v) => (
              <div key={v.id} className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-muted shrink-0">
                    <Smartphone size={18} className="text-muted-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm">{v.id}</span>
                      <span className="text-sm font-medium">{v.customer}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">COD: {v.amount} • {v.time}</p>
                  </div>
                </div>
                <Badge variant="secondary" className={`${v.statusColor} shrink-0`}>{v.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}