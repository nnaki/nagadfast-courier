'use client';

import { MessageCircle, Users, Clock, Send, Smile, Paperclip, Bot, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'সক্রিয় চ্যাট', value: '৩২', change: 'এখন চলছে', icon: MessageCircle, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'আজ মোট চ্যাট', value: '৫৮০', change: '↑ ১২% গতকালের চেয়ে', icon: Users, bg: 'from-sky-500 to-sky-600' },
  { label: 'গড় রেসপন্স', value: '৪৫ সে.', change: 'SLA: ৬০ সে.', icon: Clock, bg: 'from-orange-500 to-orange-600' },
  { label: 'সন্তুষ্টি', value: '৯০%', change: '↑ ৩% উন্নতি', icon: Smile, bg: 'from-purple-500 to-purple-600' },
];

const conversations = [
  { id: 'CH-৩৪৫১', user: 'রাহাত হোসেন', status: 'সক্রিয়', unread: 2, lastMsg: 'আমার অর্ডারটি কখন ডেলিভারি হবে?', time: 'এইমাত্র', agent: 'AI বট', priority: 'সাধারণ' },
  { id: 'CH-৩৪৫০', user: 'সামিয়া খাতুন', status: 'সক্রিয়', unread: 3, lastMsg: 'রিটার্ন পিকআপ কবে হবে?', time: '২ মিনিট', agent: 'ফারিহা', priority: 'উচ্চ' },
  { id: 'CH-৩৪৪৯', user: 'মাহমুদ হাসান', status: 'অপেক্ষমান', unread: 1, lastMsg: 'পেমেন্ট রিফান্ড স্ট্যাটাস চাই', time: '৫ মিনিট', agent: '—', priority: 'উচ্চ' },
  { id: 'CH-৩৪৪৮', user: 'নুসরাত জাহান', status: 'সমাধান', unread: 0, lastMsg: 'ধন্যবাদ! সমাধান পেয়েছি।', time: '১৫ মিনিট', agent: 'আরিফ', priority: 'সাধারণ' },
  { id: 'CH-৩৪৪৭', user: 'আশরাফুল ইসলাম', status: 'সক্রিয়', unread: 1, lastMsg: 'বাল্ক অর্ডারের জন্য যোগাযোগ করতে চাই', time: '২০ মিনিট', agent: 'সাদিয়া', priority: 'নিম্ন' },
  { id: 'CH-৩৪৪৬', user: 'ফারহানা বেগম', status: 'সমাধান', unread: 0, lastMsg: 'সমস্যা ঠিক হয়ে গেছে, ধন্যবাদ।', time: '৪৫ মিনিট', agent: 'AI বট', priority: 'সাধারণ' },
];

const chatPreview = [
  { sender: 'গ্রাহক', msg: 'আমার অর্ডার NF-৭৮৯৩৪ কখন ডেলিভারি হবে?', time: '১২:০০' },
  { sender: 'AI বট', msg: 'আপনার অর্ডারটি আজ সন্ধ্যা ৬টার মধ্যে ডেলিভারি হবে। বর্তমানে মিরপুর হাবে আছে। রাইডার কামরুল ডেলিভারি করবেন।', time: '১২:০০' },
  { sender: 'গ্রাহক', msg: 'রাইডারের নম্বর পাবো?', time: '১২:০১' },
  { sender: 'AI বট', msg: 'রাইডারের নম্বর: ০১৭XX-XXXXXX। সরাসরি যোগাযোগ করতে পারবেন!', time: '১২:০১' },
];

function getStatusStyle(status: string) {
  switch (status) {
    case 'সক্রিয়': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
    case 'অপেক্ষমান': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
    case 'সমাধান': return 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-400';
    default: return '';
  }
}

export default function LiveChat() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-2.5">
            <MessageCircle className="text-white size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">লাইভ চ্যাট</h2>
            <p className="text-sm text-muted-foreground">রিয়েল-টাইম চ্যাট সাপোর্ট ও মনিটরিং</p>
          </div>
        </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">সক্রিয় কনভারসেশন</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[440px] overflow-y-auto space-y-2">
              {conversations.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                >
                  <div className="flex size-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 text-sm font-bold shrink-0">
                    {c.user.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">{c.user}</p>
                      <span className="text-[10px] text-muted-foreground shrink-0 ml-2">{c.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{c.lastMsg}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{c.agent}</Badge>
                      {c.unread > 0 && (
                        <span className="flex size-4 items-center justify-center rounded-full bg-red-500 text-white text-[10px]">
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">রাহাত হোসেন</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">CH-3451 • অর্ডার ট্র্যাকিং • সক্রিয়</p>
              </div>
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 gap-1">
                <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                সক্রিয়
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[300px] overflow-y-auto mb-4">
              {chatPreview.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'গ্রাহক' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] rounded-xl px-4 py-2.5 ${
                    msg.sender === 'গ্রাহক'
                      ? 'bg-muted text-foreground'
                      : 'bg-emerald-600 text-white'
                  }`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className={`text-[10px] font-medium ${msg.sender === 'গ্রাহক' ? 'text-muted-foreground' : 'text-emerald-200'}`}>
                        {msg.sender}
                      </span>
                      <span className={`text-[10px] ${msg.sender === 'গ্রাহক' ? 'text-muted-foreground' : 'text-emerald-200'}`}>
                        {msg.time}
                      </span>
                    </div>
                    <p className="text-sm">{msg.msg}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input placeholder="মেসেজ টাইপ করুন..." className="flex-1" />
              <Button size="icon" variant="ghost"><Paperclip size={18} /></Button>
              <Button size="icon" className="bg-emerald-600 hover:bg-emerald-700">
                <Send size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-700 p-5 flex items-center gap-4 text-white">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm shrink-0">
          <Bot size={24} />
        </div>
        <div>
          <p className="font-semibold text-sm">AI চ্যাটবট সক্রিয়</p>
          <p className="text-purple-100 text-sm mt-0.5">বাংলা চ্যাটবট দিয়ে 65% চ্যাট স্বয়ংক্রিয়ভাবে সমাধান হচ্ছে। মানুষের হস্তক্ষেপ 35% ক্ষেত্রে প্রয়োজন।</p>
        </div>
      </div>
    </div>
  );
}