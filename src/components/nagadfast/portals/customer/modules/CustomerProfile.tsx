'use client';

import { User, Phone, Mail, MapPin, Edit, Camera, ShieldCheck, BadgeCheck, Package, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const stats = [
  { label: 'মোট অর্ডার', value: '৪৫' },
  { label: 'ডেলিভার্ড', value: '৩৮' },
  { label: 'রেটিং (গড়)', value: '৪.৫/৫' },
  { label: 'যোগদান', value: '৬ মাস আগে' },
];

const recentOrders = [
  { id: 'NF-২৪০১১৫', item: 'ওয়্যারলেস ইয়ারবাড', amount: '৳২,৪৫০', status: 'ডেলিভার্ড' },
  { id: 'NF-২৪০১০৮', item: 'USB-C চার্জার', amount: '৳৪৫০', status: 'ডেলিভার্ড' },
  { id: 'NF-২৪০১১৮', item: 'স্মার্টওয়াচ প্রো', amount: '৳৩,৫০০', status: 'ইন-ট্রানজিট' },
];

export default function CustomerProfile() {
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
                <AvatarFallback className="text-2xl font-bold text-white bg-cyan-500">আ</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="icon" className="absolute bottom-0 right-0 size-8 rounded-full bg-background border-2">
                <Camera size={14} />
              </Button>
            </div>
            <h2 className="text-lg font-bold">আকবর আলী</h2>
            <p className="text-sm text-muted-foreground">কাস্টমার আইডি: CST-৪৫২৩</p>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <BadgeCheck className="text-cyan-500 size-5" />
              <span className="text-sm text-cyan-600 dark:text-cyan-400 font-medium">ভেরিফাইড কাস্টমার</span>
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
                  <p className="text-sm font-medium">আকবর আলী</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <Phone className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ফোন নম্বর</p>
                  <p className="text-sm font-medium">০১৭১২-৩৪৫৬৭৮</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <Mail className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ইমেইল</p>
                  <p className="text-sm font-medium">akbar.customer@email.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                <MapPin className="text-muted-foreground size-5 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">ডিফল্ট ঠিকানা</p>
                  <p className="text-sm font-medium">বাড়ি ১২, রোড ৫, মিরপুর ১০, ঢাকা</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Package size={18} />সাম্প্রতিক অর্ডার
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentOrders.map((o) => (
            <div key={o.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm">{o.id}</span>
                  <span className="text-sm font-medium">{o.item}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{o.amount}</p>
              </div>
              <Badge variant="secondary" className={
                o.status === 'ডেলিভার্ড' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
              }>{o.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}