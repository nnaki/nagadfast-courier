'use client';

import { User, Phone, Mail, MapPin, Bike, Edit, Camera, ShieldCheck, BadgeCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

const stats = [
  { label: 'মোট ডেলিভারি', value: '২,৮৪৫' },
  { label: 'রেটিং', value: '৪.৮/৫' },
  { label: 'যোগদান', value: '৮ মাস আগে' },
  { label: 'শিফট', value: 'সকাল ৯AM - সন্ধ্যা ৬PM' },
];

export default function RiderProfile() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">প্রোফাইল</h1>
        <p className="text-sm text-muted-foreground mt-1">আপনার ব্যক্তিগত তথ্য ও সেটিংস</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="relative inline-block mb-4">
              <Avatar className="size-24 mx-auto">
                <AvatarFallback className="text-2xl font-bold text-white bg-green-500">ত</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="icon" className="absolute bottom-0 right-0 size-8 rounded-full bg-background border-2">
                <Camera size={14} />
              </Button>
            </div>
            <h2 className="text-lg font-bold">তানভীর আহমেদ</h2>
            <p className="text-sm text-muted-foreground">রাইডার আইডি: RD-২৪৫৮</p>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <BadgeCheck className="text-green-500 size-5" />
              <span className="text-sm text-green-600 dark:text-green-400 font-medium">ভেরিফাইড রাইডার</span>
            </div>
            <Separator className="my-4" />
            <div className="grid grid-cols-2 gap-3 text-left">
              {stats.map((s) => (
                <div key={s.label} className="p-2 rounded-lg bg-muted/50">
                  <p className="text-[10px] text-muted-foreground">{s.label}</p>
                  <p className="text-sm font-semibold mt-0.5">{s.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">ব্যক্তিগত তথ্য</CardTitle>
              <Button variant="outline" size="sm"><Edit size={14} className="mr-1.5" />সম্পাদনা</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <User className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">পূর্ণ নাম</p>
                  <p className="text-sm font-medium">তানভীর আহমেদ</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <Phone className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ফোন নম্বর</p>
                  <p className="text-sm font-medium">০১৯১৫-৬৭৮৯০১</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <Mail className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ইমেইল</p>
                  <p className="text-sm font-medium">tanvir.rider@email.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <MapPin className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ঠিকানা</p>
                  <p className="text-sm font-medium">বাড়ি ৫, রোড ৩, মিরপুর ১০, ঢাকা</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <Bike className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">গাড়ির ধরন</p>
                  <p className="text-sm font-medium">মোটরসাইকেল (হোন্ডা ডিও)</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <ShieldCheck className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">NID ভেরিফিকেশন</p>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">ভেরিফাইড</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}