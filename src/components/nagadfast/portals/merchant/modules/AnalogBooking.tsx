'use client';

import { FileText, Clock, CheckCircle2, Send, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const kpis = [
  { label: 'মোট বুকিং', value: '৬৭২', change: '+৯.৮%', icon: FileText, bg: 'from-orange-500 to-orange-600' },
  { label: 'আজকের বুকিং', value: '১৮', change: '+৪', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'কনফার্ম হয়েছে', value: '৬৪৫', change: '+১১.২%', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'প্রত্যাখ্যাত', value: '৯', change: '-২', icon: FileText, bg: 'from-red-500 to-red-600' },
];

export default function AnalogBooking() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">অ্যানালগ বুকিং</h1>
        <p className="text-sm text-muted-foreground mt-1">ম্যানুয়ালি পার্সেল বুকিং করুন</p>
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
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">{kpi.change} গত মাসের তুলনায়</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Plus size={18} />
            নতুন পার্সেল বুকিং
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">প্রেরকের নাম</Label>
              <Input placeholder="প্রেরকের নাম" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">প্রেরকের ফোন</Label>
              <Input placeholder="০১XXX-XXXXXX" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">পিকআপ ঠিকানা</Label>
              <Input placeholder="পিকআপ ঠিকানা" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">প্রাপকের নাম</Label>
              <Input placeholder="প্রাপকের নাম" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">প্রাপকের ফোন</Label>
              <Input placeholder="০১XXX-XXXXXX" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">ডেলিভারি ঠিকানা</Label>
              <Input placeholder="ডেলিভারি ঠিকানা" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">ডেলিভারি জেলা</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="জেলা নির্বাচন" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="dhaka">ঢাকা</SelectItem>
                  <SelectItem value="chittagong">চট্টগ্রাম</SelectItem>
                  <SelectItem value="sylhet">সিলেট</SelectItem>
                  <SelectItem value="rajshahi">রাজশাহী</SelectItem>
                  <SelectItem value="khulna">খুলনা</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">পার্সেলের ওজন (কেজি)</Label>
              <Input type="number" placeholder="০.৫" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">COD পরিমাণ (৳)</Label>
              <Input type="number" placeholder="০" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">পণ্যের বিবরণ</Label>
              <Textarea placeholder="পণ্যের নাম, সংখ্যা, মূল্য..." rows={3} />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">বিশেষ নির্দেশনা</Label>
              <Textarea placeholder="ফ্র্যাজিল, সাবধানে রাখুন ইত্যাদি..." rows={3} />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button>
              <Send size={16} className="mr-1.5" />বুকিং কনফার্ম করুন
            </Button>
            <Button variant="outline">ড্রাফট সেভ করুন</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}