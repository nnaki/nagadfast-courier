'use client';

import { CalendarCheck, Clock, CheckCircle2, AlertCircle, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const kpis = [
  { label: 'এই মাসে', value: '২২ দিন', change: '৯২% হাজিরি', icon: CalendarCheck, bg: 'from-green-500 to-green-600' },
  { label: 'চলতি সপ্তাহ', value: '৫ দিন', change: '১০০%', icon: Calendar, bg: 'from-emerald-500 to-emerald-600' },
  { label: 'বিলম্ব', value: '১ দিন', change: 'এই মাসে', icon: Clock, bg: 'from-amber-500 to-amber-600' },
  { label: 'অনুপস্থিত', value: '০ দিন', change: 'চমৎকার', icon: AlertCircle, bg: 'from-sky-500 to-sky-600' },
];

const attendance = [
  { date: '১২ জানুয়ারি ২০২৫', day: 'রবিবার', checkIn: '৮:৫৫ AM', checkOut: '৬:০৫ PM', hours: '৯ ঘণ্টা ১০ মি.', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১১ জানুয়ারি ২০২৫', day: 'শনিবার', checkIn: '৯:০২ AM', checkOut: '৬:০০ PM', hours: '৮ ঘণ্টা ৫৮ মি.', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '১০ জানুয়ারি ২০২৫', day: 'শুক্রবার', checkIn: '৯:১৫ AM', checkOut: '৬:১০ PM', hours: '৮ ঘণ্টা ৫৫ মি.', status: 'বিলম্ব', statusColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  { date: '০৯ জানুয়ারি ২০২৫', day: 'বৃহস্পতিবার', checkIn: '৮:৪৫ AM', checkOut: '৬:০০ PM', hours: '৯ ঘণ্টা ১৫ মি.', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '০৮ জানুয়ারি ২০২৫', day: 'বুধবার', checkIn: '৮:৫০ AM', checkOut: '৬:০৫ PM', hours: '৯ ঘণ্টা ১৫ মি.', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '০৭ জানুয়ারি ২০২৫', day: 'মঙ্গলবার', checkIn: '৯:০০ AM', checkOut: '৬:০০ PM', hours: '৯ ঘণ্টা', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  { date: '০৬ জানুয়ারি ২০২৫', day: 'সোমবার', checkIn: '৮:৪০ AM', checkOut: '৬:১৫ PM', hours: '৯ ঘণ্টা ৩৫ মি.', status: 'উপস্থিত', statusColor: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
];

export default function Attendance() {
  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">এটেন্ডেন্স</h1>
        <p className="text-sm text-muted-foreground mt-1">আপনার হাজিরি ও শিফট তথ্য</p>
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
        <CardHeader className="pb-3">
          <CardTitle className="text-base">হাজিরি লগ</CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-4">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">তারিখ</TableHead>
                  <TableHead className="hidden sm:table-cell">দিন</TableHead>
                  <TableHead>চেক-ইন</TableHead>
                  <TableHead className="hidden sm:table-cell">চেক-আউট</TableHead>
                  <TableHead>সময়</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendance.map((a) => (
                  <TableRow key={a.date}>
                    <TableCell className="pl-6 font-medium text-sm">{a.date}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{a.day}</TableCell>
                    <TableCell className="text-sm">{a.checkIn}</TableCell>
                    <TableCell className="hidden sm:table-cell text-sm">{a.checkOut}</TableCell>
                    <TableCell className="text-sm">{a.hours}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={a.statusColor}>{a.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}