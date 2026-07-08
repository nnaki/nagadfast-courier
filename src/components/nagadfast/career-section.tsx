'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Building,
  Users,
  Rocket,
  Heart,
  ChevronRight,
  DollarSign,
} from 'lucide-react';
import { formatSalary } from '@/lib/format';

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  level: string;
  salaryMin: number | null;
  salaryMax: number | null;
  description: string;
  requirements: string;
}

const companyValues = [
  { icon: Rocket, title: 'Build for Bangladesh', description: 'We solve real problems for 170M+ people. Every feature you build impacts daily life.' },
  { icon: Users, title: 'Engineering Excellence', description: '66+ microservices, event-driven architecture, and AI-first approach — at massive scale.' },
  { icon: Heart, title: 'Zero-Trust Culture', description: 'Transparency, meritocracy, and psychological safety. Your best work happens here.' },
  { icon: Building, title: 'Hypergrowth', description: '40% YoY growth, 15M+ parcels, expanding into every vertical of Bangladeshi commerce.' },
];

const milestones = [
  { year: '2022', event: 'Founded — started with 5 people and a dream' },
  { year: '2023', event: '1M parcels milestone — expanded to 32 districts' },
  { year: '2024', event: 'NagadMart launched — AI Command Center went live' },
  { year: '2025', event: '15M+ parcels — 64 districts — 10,000+ merchants' },
];

export default function CareerSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    fetch('/api/jobs')
      .then((res) => res.ok ? res.json() : [])
      .then(setJobs)
      .catch(() => {});
  }, []);

  return (
    <section id="careers" ref={ref} className="py-20 sm:py-28 bg-[oklch(0.99_0.005_85)] relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[oklch(0.68_0.19_50/0.04)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-emerald-50 text-emerald-700 border-emerald-100 mb-4">
            <Rocket className="mr-1.5 h-3.5 w-3.5" />
            We&apos;re Hiring — Join the Mission
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Build the Future of
            <span className="text-gradient"> Bangladeshi Logistics</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join 500+ engineers, operators, and builders transforming how Bangladesh ships, shops, and connects.
          </p>
        </motion.div>

        {/* Company Values */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-20">
          {companyValues.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
            >
              <Card className="h-full border-[oklch(0.92_0.01_80)] bg-white/80 hover:shadow-lg transition-all cursor-default">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.68_0.19_50/0.1)] to-[oklch(0.55_0.22_25/0.05)] text-[oklch(0.68_0.19_50)] mb-4">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-extrabold text-foreground mb-8 text-center">Our Journey</h3>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[oklch(0.68_0.19_50)] via-[oklch(0.55_0.22_25)] to-[oklch(0.92_0.01_80)]" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className={`relative flex items-center gap-4 mb-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
              >
                <div className={`flex-1 hidden sm:block ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="inline-block">
                    <Badge variant="outline" className="font-bold text-sm">{m.year}</Badge>
                    <p className="text-sm text-muted-foreground mt-1">{m.event}</p>
                  </div>
                </div>
                <div className="relative z-10 h-8 w-8 shrink-0 rounded-full bg-gradient-to-br from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] border-4 border-[oklch(0.99_0.005_85)] shadow-lg" />
                <div className="flex-1 sm:hidden">
                  <Badge variant="outline" className="font-bold text-sm">{m.year}</Badge>
                  <p className="text-sm text-muted-foreground mt-1">{m.event}</p>
                </div>
                <div className="flex-1 hidden sm:block" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Job Listings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-2 text-center">Open Positions</h3>
          <p className="text-muted-foreground text-center mb-8">Find your next role. Build something that matters.</p>

          <div className="space-y-4 max-w-3xl mx-auto">
            {jobs.length > 0 ? jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.08 }}
              >
                <Card className="border-[oklch(0.92_0.01_80)] hover:shadow-lg hover:border-[oklch(0.68_0.19_50/0.2)] transition-all group cursor-pointer">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-bold text-foreground group-hover:text-[oklch(0.68_0.19_50)] transition-colors">
                          {job.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <Badge variant="secondary" className="text-xs font-medium">
                            {job.department}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {job.type.replace('-', ' ')}
                          </div>
                          {job.salaryMin && job.salaryMax && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <DollarSign className="h-3 w-3" />
                              {formatSalary(job.salaryMin, job.salaryMax)}
                            </div>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-[oklch(0.68_0.19_50)] group-hover:translate-x-1 transition-all shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )) : (
              Array(4).fill(null).map((_, i) => (
                <Card key={i} className="border-[oklch(0.92_0.01_80)]">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-[oklch(0.96_0.02_70)] animate-pulse" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-[oklch(0.96_0.02_70)] rounded w-48 animate-pulse" />
                        <div className="h-3 bg-[oklch(0.96_0.02_70)] rounded w-32 animate-pulse" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}