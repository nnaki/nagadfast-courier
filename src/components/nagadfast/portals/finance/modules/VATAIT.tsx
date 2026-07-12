'use client';

import { Percent, FileText, Clock, CheckCircle2, AlertTriangle, Download, Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const kpis = [
  { label: 'VAT দায়', value: '৳১২.৫ লক্ষ', change: 'জুলাই ২০২৫', icon: Percent, bg: 'from-sky-500 to-sky-600' },
  { label: 'AIT দায়', value: '৳৮.২ লক্ষ', change: 'আয়কর প্রদান', icon: FileText, bg: 'from-violet-500 to-violet-600' },
  { label: 'পেন্ডিং ফাইলিং', value: '৩', change: 'NBR ডেডলাইন: ১৫ আগস্ট', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'চালান জমা', value: '৯৫%', change: 'সময়মতো জমা', icon: CheckCircle2, bg: 'from-emerald-500 to-emerald-600' },
];

const vatEntries = [
  { month: 'জুলাই ২০২৫', type: 'VAT', taxable: '৳৪.২ কোটি', rate: '১৫%', amount: '৳৬৩.০ লক্ষ', inputCredit: '৳৫০.৫ লক্ষ', netPayable: '৳১২.৫ লক্ষ', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', dueDate: '১৫ আগস্ট ২০২৫' },
  { month: 'জুন ২০২৫', type: 'VAT', taxable: '৳৩.৮ কোটি', rate: '১৫%', amount: '৳৫৭.০ লক্ষ', inputCredit: '৳৪৮.২ লক্ষ', netPayable: '৳৮.৮ লক্ষ', status: 'জমা দেওয়া হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', dueDate: '১৫ জুলাই ২০২৫' },
  { month: 'মে ২০২৫', type: 'VAT', taxable: '৳৩.৫ কোটি', rate: '১৫%', amount: '৳৫২.৫ লক্ষ', inputCredit: '৳৪৪.০ লক্ষ', netPayable: '৳৮.৫ লক্ষ', status: 'জমা দেওয়া হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', dueDate: '১৫ জুন ২০২৫' },
  { month: 'জুলাই ২০২৫', type: 'AIT', taxable: '৳৮.২ লক্ষ', rate: '১০%', amount: '৳৮.২ লক্ষ', inputCredit: '—', netPayable: '৳৮.২ লক্ষ', status: 'পেন্ডিং', statusColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', dueDate: '৩১ জুলাই ২০২৫' },
  { month: 'জুন ২০২৫', type: 'AIT', taxable: '৳৭.৫ লক্ষ', rate: '১০%', amount: '৳৭.৫ লক্ষ', inputCredit: '—', netPayable: '৳৭.৫ লক্ষ', status: 'জমা দেওয়া হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', dueDate: '৩০ জুন ২০২৫' },
  { month: 'মে ২০২৫', type: 'AIT', taxable: '৳৬.৮ লক্ষ', rate: '১০%', amount: '৳৬.৮ লক্ষ', inputCredit: '—', netPayable: '৳৬.৮ লক্ষ', status: 'জমা দেওয়া হয়েছে', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', dueDate: '৩১ মে ২০২৫' },
];

const vatAlerts = [
  { title: 'VAT রিটার্ন জমা', dueDate: '১৫ আগস্ট ২০২৫', daysLeft: 31, severity: 'মাঝারি' },
  { title: 'AIT চালান জমা', dueDate: '৩১ জুলাই ২০২৫', daysLeft: 16, severity: 'উচ্চ' },
  { title: 'ত্রৈমাসিক রিপোর্ট', dueDate: '৩১ আগস্ট ২০২৫', daysLeft: 47, severity: 'নিম্ন' },
];

export default function VATAIT() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">VAT / AIT ম্যানেজমেন্ট</h2>
          <p className="text-sm text-muted-foreground mt-0.5">ভ্যাট, আয়কর ও কর ফাইলিং ম্যানেজমেন্ট</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Calculator size={14} />
            ক্যালকুলেটর
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download size={14} />
            চালান
          </Button>
          <Button size="sm" className="gap-1.5">
            <FileText size={14} />
            নতুন ফাইলিং
          </Button>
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

      <Tabs defaultValue="filings">
        <TabsList>
          <TabsTrigger value="filings">ফাইলিং তালিকা</TabsTrigger>
          <TabsTrigger value="alerts">সতর্কতা</TabsTrigger>
        </TabsList>

        <TabsContent value="filings" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">VAT/AIT ফাইলিং তালিকা</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-4">
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">মাস</TableHead>
                      <TableHead>ধরন</TableHead>
                      <TableHead className="hidden md:table-cell">করযোগ্য</TableHead>
                      <TableHead className="hidden lg:table-cell">হার</TableHead>
                      <TableHead>প্রদেয়</TableHead>
                      <TableHead className="hidden lg:table-cell">ইনপুট ক্রেডিট</TableHead>
                      <TableHead>নেট প্রদেয়</TableHead>
                      <TableHead>স্ট্যাটাস</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {vatEntries.map((e, i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">{e.month}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-mono">{e.type}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-sm text-muted-foreground">{e.taxable}</TableCell>
                        <TableCell className="hidden lg:table-cell text-sm">{e.rate}</TableCell>
                        <TableCell className="font-mono text-sm">{e.amount}</TableCell>
                        <TableCell className="hidden lg:table-cell font-mono text-sm text-emerald-600 dark:text-emerald-400">{e.inputCredit}</TableCell>
                        <TableCell className="font-mono text-sm font-medium">{e.netPayable}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={e.statusColor}>{e.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">আসন্ন ডেডলাইন সতর্কতা</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {vatAlerts.map((alert, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-lg border bg-card">
                  <div className={`flex size-10 items-center justify-center rounded-lg shrink-0 ${alert.severity === 'উচ্চ' ? 'bg-red-100 dark:bg-red-900/30' : alert.severity === 'মাঝারি' ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-sky-100 dark:bg-sky-900/30'}`}>
                    <AlertTriangle size={18} className={alert.severity === 'উচ্চ' ? 'text-red-600 dark:text-red-400' : alert.severity === 'মাঝারি' ? 'text-amber-600 dark:text-amber-400' : 'text-sky-600 dark:text-sky-400'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{alert.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">ডেডলাইন: {alert.dueDate}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Progress value={Math.max(0, (30 - alert.daysLeft) / 30 * 100)} className="h-1.5 flex-1" />
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.daysLeft} দিন বাকি</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className={alert.severity === 'উচ্চ' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : alert.severity === 'মাঝারি' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400'}>
                    {alert.severity}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}