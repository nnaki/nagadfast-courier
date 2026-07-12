'use client';

import { HelpCircle, MessageSquare, Phone, Mail, Search, ChevronRight, BookOpen, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const kpis = [
  { label: 'FAQ নিবন্ধ', value: '৪৫', change: 'সাহায্য পাতা', icon: BookOpen, bg: 'from-cyan-500 to-cyan-600' },
  { label: 'আমার টিকেট', value: '২', change: '১ চলমান', icon: MessageSquare, bg: 'from-amber-500 to-amber-600' },
  { label: 'গড় সমাধান সময়', value: '৪ ঘণ্টা', change: 'দ্রুত সাপোর্ট', icon: Phone, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'সন্তুষ্টি হার', value: '৯২%', change: 'গত মাসে', icon: Mail, bg: 'from-sky-500 to-sky-600' },
];

const faqs = [
  { q: 'পার্সেল কিভাবে ট্র্যাক করব?', a: 'পার্সেল ট্র্যাকিং পেজে গিয়ে আপনার পার্সেল আইডি (NF-XXXXXX) লিখে ট্র্যাক করুন।' },
  { q: 'রিটার্ন পলিসি কি?', a: 'ডেলিভারির ৩ দিনের মধ্যে রিটার্ন রিকোয়েস্ট করতে পারবেন। পণ্য অবশ্যই অব্যবহৃত অবস্থায় থাকতে হবে।' },
  { q: 'COD পেমেন্ট কিভাবে কাজ করে?', a: 'ডেলিভারির সময় রাইডারের কাছে নগদ টাকা দিয়ে পার্সেল গ্রহণ করুন।' },
  { q: 'ডেলিভারিতে কত সময় লাগে?', a: 'ঢাকার মধ্যে ১-২ দিন, ঢাকার বাইরে ২-৫ দিন সময় লাগতে পারে।' },
  { q: 'ডিসপিউট কিভাবে দাবি করব?', a: 'অর্ডারের বিবরণে গিয়ে "ডিসপিউট দাবি" বাটনে ক্লিক করে বিস্তারিত জানান।' },
  { q: 'ওয়ালেটে টাকা কিভাবে যোগ করব?', a: 'ডিজিটাল ওয়ালেট পেজ থেকে "টাকা যোগ করুন" বাটনে ক্লিক করুন। বিকাশ/নগদ দিয়ে টপ-আপ করতে পারবেন।' },
];

const tickets = [
  { id: 'TKT-০০২', subject: 'পার্সেল এখনো পৌঁছায়নি', status: 'চলমান', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', date: '১২ জানুয়ারি ২০২৫' },
  { id: 'TKT-০০১', subject: 'ভুল পণ্য এসেছে', status: 'সমাধান হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', date: '০৮ জানুয়ারি ২০২৫' },
];

export default function HelpCenter() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">সাহায্য কেন্দ্র</h1>
        <p className="text-sm text-muted-foreground mt-1">প্রশ্ন ও সমস্যার সমাধান খুঁজুন</p>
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
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <CardTitle className="text-base">সাধারণ প্রশ্নাবলী</CardTitle>
                <div className="relative max-w-xs w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input placeholder="প্রশ্ন খুঁজুন..." className="pl-9 h-9" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {faqs.map((f, i) => (
                <details key={i} className="group rounded-lg border bg-muted/30">
                  <summary className="flex items-center justify-between cursor-pointer p-4 font-medium text-sm list-none">
                    {f.q}
                    <ChevronRight size={16} className="text-muted-foreground transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="px-4 pb-4 text-sm text-muted-foreground">{f.a}</div>
                </details>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">যোগাযোগ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-sm">
                <MessageSquare size={16} className="mr-2" />লাইভ চ্যাট
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm">
                <Phone size={16} className="mr-2" />কল: ০৯৬১০-৩৩৩৩৩৩
              </Button>
              <Button variant="outline" className="w-full justify-start text-sm">
                <Mail size={16} className="mr-2" />ইমেইল পাঠান
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">আমার টিকেট</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tickets.map((t) => (
                <div key={t.id} className="p-3 rounded-lg border bg-muted/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                    <Badge variant="secondary" className={t.statusColor}>{t.status}</Badge>
                  </div>
                  <p className="text-sm font-medium">{t.subject}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t.date}</p>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full"><Plus size={14} className="mr-1.5" />নতুন টিকেট</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}