'use client';

import { Settings, Bell, Globe, Palette, Shield, Store, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

const kpis = [
  { label: 'প্রোফাইল সম্পূর্ণতা', value: '৮৫%', change: 'ভালো', icon: Store, bg: 'from-orange-500 to-orange-600' },
  { label: 'API কী', value: '২', change: 'সক্রিয়', icon: Shield, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'নোটিফিকেশন', value: '১২', change: 'আজকে', icon: Bell, bg: 'from-amber-500 to-amber-600' },
  { label: 'ব্রান্ড কালার', value: '#F26522', change: 'সেট আছে', icon: Palette, bg: 'from-sky-500 to-sky-600' },
];

export default function Settings() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">সেটিংস</h1>
        <p className="text-sm text-muted-foreground mt-1">আপনার মার্চেন্ট অ্যাকাউন্ট কনফিগার করুন</p>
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

      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="general">
            <div className="border-b px-4">
              <TabsList className="h-12 bg-transparent p-0">
                <TabsTrigger value="general" className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none">সাধারণ</TabsTrigger>
                <TabsTrigger value="notification" className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none">নোটিফিকেশন</TabsTrigger>
                <TabsTrigger value="branding" className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none">ব্র্যান্ডিং</TabsTrigger>
                <TabsTrigger value="security" className="rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none">নিরাপত্তা</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="general" className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">দোকানের নাম</Label>
                  <Input defaultValue="রহিম ইলেকট্রনিক্স" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">মোবাইল নম্বর</Label>
                  <Input defaultValue="০১৭১২-৩৪৫৬৭৮" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">ইমেইল</Label>
                  <Input defaultValue="info@rahimelectronics.com" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">ডিফল্ট ভাষা</Label>
                  <Select defaultValue="bn">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bn">বাংলা</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">পিকআপ ঠিকানা</Label>
                <Input defaultValue="বাড়ি ১২, রোড ৫, মিরপুর ১০, ঢাকা-১২১৬" />
              </div>
              <Button><Save size={16} className="mr-1.5" />সেভ করুন</Button>
            </TabsContent>

            <TabsContent value="notification" className="p-6 space-y-4">
              {[
                { label: 'অর্ডার নোটিফিকেশন', desc: 'নতুন অর্ডার আসলে নোটিফিকেশন পান', defaultChecked: true },
                { label: 'ডেলিভারি আপডেট', desc: 'পার্সেলের ডেলিভারি স্ট্যাটাস আপডেট', defaultChecked: true },
                { label: 'পেমেন্ট নোটিফিকেশন', desc: 'পেমেন্ট সম্পন্ন হলে জানান', defaultChecked: true },
                { label: 'মার্কেটিং ইমেইল', desc: 'প্রমোশনাল ইমেইল গ্রহণ', defaultChecked: false },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="font-medium text-sm">{n.label}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                  </div>
                  <Switch defaultChecked={n.defaultChecked} />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="branding" className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">ব্র্যান্ড কালার</Label>
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-[#F26522]" />
                    <Input defaultValue="#F26522" className="max-w-[150px]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">লোগো</Label>
                  <Button variant="outline" size="sm">লোগো আপলোড করুন</Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="security" className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm">বর্তমান পাসওয়ার্ড</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">নতুন পাসওয়ার্ড</Label>
                  <Input type="password" />
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between p-4 rounded-lg border">
                <div>
                  <p className="font-medium text-sm">টু-ফ্যাক্টর অথেনটিকেশন</p>
                  <p className="text-xs text-muted-foreground">অতিরিক্ত নিরাপত্তার জন্য 2FA চালু করুন</p>
                </div>
                <Switch />
              </div>
              <Button><Save size={16} className="mr-1.5" />আপডেট করুন</Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}