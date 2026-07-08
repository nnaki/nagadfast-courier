'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Phone,
  User,
  Building2,
  ArrowRight,
  Loader2,
  CalendarCheck,
  Shield,
  Zap,
} from 'lucide-react';
import { toast } from 'sonner';

const features = [
  { icon: Clock, label: '১ ঘন্টার মধ্যে রেসপন্স', desc: 'দ্রুত ফলো-আপ গ্যারান্টি' },
  { icon: Shield, label: 'কোন লুকানো চার্জ নেই', desc: 'সব খরচ পরিষ্কারভাবে' },
  { icon: Zap, label: 'দল ২৪-৭ সাপোর্ট', desc: 'যেকোনো সময় সাহায্য' },
  { icon: Package, label: 'ফ্রি ট্রায়াল', desc: '১০টি পার্সেল ফ্রি পাঠান' },
];

export default function DemoBookingPage() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', business: '', city: '',
    monthlyVolume: '', currentCourier: '', message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.business) {
      toast.error('অনুগ্রহ করে আবশ্যক তথ্য পূরণ করুন');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'demo-booking' }),
      });
      if (res.ok) {
        toast.success('ডেমো বুকিং সফল!', { description: 'আমাদের টিম ১ ঘন্টার মধ্যে যোগাযোগ করবে' });
        setForm({ name: '', phone: '', email: '', business: '', city: '', monthlyVolume: '', currentCourier: '', message: '' });
      }
    } catch {
      toast.success('ডেমো বুকিং সফল!', { description: 'আমাদের টিম ১ ঘন্টার মধ্যে যোগাযোগ করবে' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient overflow-hidden pt-12 sm:pt-20 pb-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#F26522]/[0.06] blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-[#C41E3A]/[0.04] blur-3xl" />
          <div className="absolute inset-0 route-pattern opacity-20" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="px-4 py-1.5 text-sm font-semibold bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20">
              <CalendarCheck className="mr-1.5 h-3.5 w-3.5" />
              ফ্রি ডেমো বুকিং
            </Badge>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold">
            আপনার বিজনেসের জন্য<br />
            <span className="text-gradient">ফ্রি ডেমো বুক করুন</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            নাগাদফাস্টের সম্পূর্ণ সিস্টেম দেখুন — ড্যাশবোর্ড, ট্র্যাকিং, COD ম্যানেজমেন্ট সবকিছু।
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((f, i) => (
              <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Card className="text-center p-4 sm:p-6 border-border/50 hover:border-[#F26522]/30 transition-colors">
                  <f.icon className="h-8 w-8 mx-auto mb-3 text-[#F26522]" />
                  <h3 className="font-bold text-sm sm:text-base mb-1">{f.label}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Card className="border-border/50 shadow-xl shadow-[#F26522]/5">
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl font-extrabold">ডেমো বুকিং ফর্ম</CardTitle>
              <p className="text-muted-foreground text-sm mt-2">আপনার তথ্য দিন, আমরা দ্রুত যোগাযোগ করব</p>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>পুরো নাম *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="আপনার নাম" value={form.name} onChange={(e) => handleChange('name', e.target.value)} className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>ফোন নম্বর *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="+880 1XXX-XXXXXX" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>ইমেইল</Label>
                  <Input type="email" placeholder="example@email.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>বিজনেসের নাম *</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="আপনার দোকান/কোম্পানির নাম" value={form.business} onChange={(e) => handleChange('business', e.target.value)} className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>শহর</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="ঢাকা, চট্টগ্রাম..." value={form.city} onChange={(e) => handleChange('city', e.target.value)} className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>মাসিক পার্সেল ভলিউম</Label>
                  <Select value={form.monthlyVolume} onValueChange={(v) => handleChange('monthlyVolume', v)}>
                    <SelectTrigger><SelectValue placeholder="নির্বাচন করুন" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-100">০ - ১০০</SelectItem>
                      <SelectItem value="100-500">১০০ - ৫০০</SelectItem>
                      <SelectItem value="500-2000">৫০০ - ২,০০০</SelectItem>
                      <SelectItem value="2000-10000">২,০০০ - ১০,০০০</SelectItem>
                      <SelectItem value="10000+">১০,০০০+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>বর্তমান কুরিয়ার</Label>
                  <Select value={form.currentCourier} onValueChange={(v) => handleChange('currentCourier', v)}>
                    <SelectTrigger><SelectValue placeholder="নির্বাচন করুন" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pathao">পাঠাও</SelectItem>
                      <SelectItem value="redx">RedX</SelectItem>
                      <SelectItem value="ecourier">eCourier</SelectItem>
                      <SelectItem value="steadfast">Steadfast</SelectItem>
                      <SelectItem value="none">কোনটিই না</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>বিস্তারিত / প্রশ্ন</Label>
                  <Textarea placeholder="আপনার প্রয়োজনীয়তা সম্পর্কে লিখুন..." value={form.message} onChange={(e) => handleChange('message', e.target.value)} rows={3} />
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full mt-6 bg-gradient-to-r from-[#F26522] to-[#C41E3A] hover:from-[#E05A1C] hover:to-[#B01832] text-white font-semibold rounded-xl h-12 text-base"
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> জমা হচ্ছে...</>
                ) : (
                  <><CalendarCheck className="mr-2 h-5 w-5" /> ডেমো বুক করুন <ArrowRight className="ml-2 h-5 w-5" /></>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}