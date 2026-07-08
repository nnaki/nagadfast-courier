'use client';

import { useRef, useState, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { formatBDT } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Calculator,
  ArrowRight,
  Package,
  MapPin,
  Clock,
  DollarSign,
  ArrowLeft,
  Truck,
  Weight,
  Banknote,
  CheckCircle2,
  Zap,
} from 'lucide-react';

/* ========== Animation Helpers ========== */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function FadeUp({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div variants={fadeUp} custom={delay} className={className}>
      {children}
    </motion.div>
  );
}

/* ========== Pricing Logic ========== */
type DeliveryZone = 'dhaka' | 'outside';
type ServiceType = 'same-day' | 'next-day' | 'regular' | 'hub-to-hub';

interface PricingConfig {
  base: number;
  extraPerKg: number;
  time: string;
  available: boolean;
}

const PRICING: Record<DeliveryZone, Record<ServiceType, PricingConfig>> = {
  dhaka: {
    'same-day': { base: 60, extraPerKg: 15, time: '১২ ঘন্টা', available: true },
    'next-day': { base: 50, extraPerKg: 12, time: '২৪ ঘন্টা', available: true },
    regular: { base: 45, extraPerKg: 10, time: '৪৮-৭২ ঘন্টা', available: true },
    'hub-to-hub': { base: 30, extraPerKg: 8, time: '৪৮-৯৬ ঘন্টা', available: true },
  },
  outside: {
    'same-day': { base: 0, extraPerKg: 0, time: '', available: false },
    'next-day': { base: 70, extraPerKg: 20, time: '২৪-৪৮ ঘন্টা', available: true },
    regular: { base: 45, extraPerKg: 15, time: '৪৮-৭২ ঘন্টা', available: true },
    'hub-to-hub': { base: 35, extraPerKg: 10, time: '৪৮-৯৬ ঘন্টা', available: true },
  },
};

function getCODRate(amount: number): { rate: number; percentage: string } {
  if (amount <= 0) return { rate: 0, percentage: '০%' };
  if (amount <= 1000) return { rate: 0.015, percentage: '১.৫%' };
  if (amount <= 5000) return { rate: 0.01, percentage: '১%' };
  return { rate: 0.0075, percentage: '০.৭৫%' };
}

function calculateShipping(zone: DeliveryZone, service: ServiceType, weight: number, codAmount: number) {
  const config = PRICING[zone][service];
  if (!config.available) return null;

  const extraWeight = Math.max(0, weight - 1);
  const extraWeightCost = extraWeight * config.extraPerKg;
  const { rate, percentage } = getCODRate(codAmount);
  const codCharge = Math.max(0, codAmount > 0 ? Math.max(10, codAmount * rate) : 0);
  const baseCharge = config.base;
  const totalCharge = baseCharge + extraWeightCost + codCharge;

  return {
    baseCharge,
    extraWeight,
    extraPerKg: config.extraPerKg,
    extraWeightCost,
    codRate: percentage,
    codCharge,
    totalCharge,
    estimatedTime: config.time,
  };
}

/* ========== Service Labels ========== */
const serviceLabels: Record<ServiceType, string> = {
  'same-day': 'সেম-ডে (১২hr)',
  'next-day': 'নেক্সট ডে (২৪hr)',
  regular: 'রেগুলার (৪৮-৭২hr)',
  'hub-to-hub': 'হাব-টু-হাব',
};

/* ========== Quick Reference Data ========== */
const quickRefData = [
  { zone: 'ঢাকার ভিতরে', service: 'সেম-ডে', base: 60, extra: 15, time: '১২ ঘন্টা' },
  { zone: 'ঢাকার ভিতরে', service: 'নেক্সট ডে', base: 50, extra: 12, time: '২৪ ঘন্টা' },
  { zone: 'ঢাকার ভিতরে', service: 'রেগুলার', base: 45, extra: 10, time: '৪৮-৭২ ঘন্টা' },
  { zone: 'সারাদেশ', service: 'নেক্সট ডে', base: 70, extra: 20, time: '২৪-৪৮ ঘন্টা' },
  { zone: 'সারাদেশ', service: 'রেগুলার', base: 45, extra: 15, time: '৪৮-৭২ ঘন্টা' },
  { zone: 'সারাদেশ', service: 'হাব-টু-হাব', base: 35, extra: 10, time: '৪৮-৯৬ ঘন্টা' },
];

/* ========== Main Component ========== */
export default function CalculatorPage() {
  const navigate = useAppStore((s) => s.navigate);

  const [zone, setZone] = useState<DeliveryZone>('dhaka');
  const [service, setService] = useState<ServiceType>('regular');
  const [weight, setWeight] = useState<string>('1');
  const [codAmount, setCodAmount] = useState<string>('0');
  const [showResult, setShowResult] = useState(false);

  const weightNum = parseFloat(weight) || 0;
  const codNum = parseFloat(codAmount) || 0;

  // Auto-switch service if unavailable for selected zone
  const availableServices: ServiceType[] = useMemo(() => {
    return (Object.entries(PRICING[zone]) as [ServiceType, PricingConfig][])
      .filter(([, v]) => v.available)
      .map(([k]) => k);
  }, [zone]);

  const effectiveService = availableServices.includes(service) ? service : availableServices[0] || 'regular';

  const result = useMemo(() => {
    if (!showResult) return null;
    return calculateShipping(zone, effectiveService, weightNum, codNum);
  }, [zone, effectiveService, weightNum, codNum, showResult]);

  const handleCalculate = () => {
    if (weightNum < 0.1 || weightNum > 50) {
      return;
    }
    setShowResult(true);
  };

  const handleZoneChange = (val: string) => {
    setZone(val as DeliveryZone);
    setShowResult(false);
  };

  const handleServiceChange = (val: string) => {
    setService(val as ServiceType);
    setShowResult(false);
  };

  const handleRecalculate = () => {
    setShowResult(false);
  };

  return (
    <main className="min-h-screen">
      {/* ===== SECTION 1: Hero ===== */}
      <section className="hero-gradient relative overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0 route-pattern pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <FadeUp>
              <Badge variant="secondary" className="mb-4 px-4 py-1.5">
                <Calculator className="mr-1.5 h-3.5 w-3.5" />
                ক্যালকুলেটর
              </Badge>
            </FadeUp>
            <FadeUp delay={1}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                শিপিং <span className="text-gradient">ক্যালকুলেটর</span>
              </h1>
            </FadeUp>
            <FadeUp delay={2}>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                আপনার পার্সেলের ডেলিভারি খরচ এখনই হিসাব করুন
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== SECTION 2 & 3: Calculator + Result ===== */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Calculator Form */}
            <Section>
              <FadeUp>
                <Card className="glass-card sticky top-8">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      পার্সেলের তথ্য দিন
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Delivery Zone */}
                    <div className="space-y-3">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        ডেলিভারি টাইপ
                      </Label>
                      <RadioGroup value={zone} onValueChange={handleZoneChange} className="grid grid-cols-2 gap-3">
                        <label
                          htmlFor="zone-dhaka"
                          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            zone === 'dhaka'
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/40'
                          }`}
                        >
                          <RadioGroupItem value="dhaka" id="zone-dhaka" />
                          <div>
                            <p className="text-sm font-semibold">ঢাকার ভিতরে</p>
                            <p className="text-xs text-muted-foreground">ঢাকা সিটি এরিয়া</p>
                          </div>
                        </label>
                        <label
                          htmlFor="zone-outside"
                          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            zone === 'outside'
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/40'
                          }`}
                        >
                          <RadioGroupItem value="outside" id="zone-outside" />
                          <div>
                            <p className="text-sm font-semibold">ঢাকার বাইরে</p>
                            <p className="text-xs text-muted-foreground">সারাদেশ</p>
                          </div>
                        </label>
                      </RadioGroup>
                    </div>

                    {/* Service Select */}
                    <div className="space-y-2">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <Truck className="h-4 w-4 text-primary" />
                        সার্ভিস সিলেক্ট
                      </Label>
                      <Select value={effectiveService} onValueChange={handleServiceChange}>
                        <SelectTrigger className="w-full h-12 text-base">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {availableServices.map((s) => (
                            <SelectItem key={s} value={s}>
                              {serviceLabels[s]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Weight Input */}
                    <div className="space-y-2">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <Weight className="h-4 w-4 text-primary" />
                        পার্সেলের ওজন
                      </Label>
                      <div className="relative">
                        <Input
                          type="number"
                          min={0.1}
                          max={50}
                          step={0.1}
                          value={weight}
                          onChange={(e) => {
                            setWeight(e.target.value);
                            setShowResult(false);
                          }}
                          className="h-12 text-base pr-12"
                          placeholder="1"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                          কেজি
                        </span>
                      </div>
                      {weightNum > 1 && (
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <ArrowRight className="h-3 w-3" />
                          অতিরিক্ত {(weightNum - 1).toFixed(1)} কেজির জন্য অতিরিক্ত চার্জ প্রযোজ্য
                        </p>
                      )}
                    </div>

                    {/* COD Amount Input */}
                    <div className="space-y-2">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <Banknote className="h-4 w-4 text-primary" />
                        COD পরিমাণ
                        <span className="text-xs font-normal text-muted-foreground">(ঐচ্ছিক)</span>
                      </Label>
                      <div className="relative">
                        <Input
                          type="number"
                          min={0}
                          step={1}
                          value={codAmount}
                          onChange={(e) => {
                            setCodAmount(e.target.value);
                            setShowResult(false);
                          }}
                          className="h-12 text-base pr-12"
                          placeholder="0"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
                          ৳
                        </span>
                      </div>
                      {codNum > 0 && (
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <ArrowRight className="h-3 w-3" />
                          COD চার্জ: {getCODRate(codNum).percentage} (সর্বনিম্ন ৳১০)
                        </p>
                      )}
                    </div>

                    {/* Calculate Button */}
                    <Button
                      size="lg"
                      className="w-full h-13 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={handleCalculate}
                      disabled={weightNum < 0.1 || weightNum > 50}
                    >
                      <Calculator className="mr-2 h-5 w-5" />
                      খরচ হিসাব করুন
                    </Button>

                    {weightNum < 0.1 && weight !== '' && (
                      <p className="text-xs text-destructive text-center">
                        ওজন কমপক্ষে ০.১ কেজি হতে হবে
                      </p>
                    )}
                    {weightNum > 50 && (
                      <p className="text-xs text-destructive text-center">
                        ওজন সর্বোচ্চ ৫০ কেজি
                      </p>
                    )}
                  </CardContent>
                </Card>
              </FadeUp>
            </Section>

            {/* Result Display */}
            <Section>
              <div className="space-y-6">
                {!showResult ? (
                  <FadeUp>
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                      <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-6">
                        <Calculator className="h-10 w-10 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">ফলাফল এখানে দেখাবে</h3>
                      <p className="text-muted-foreground text-sm max-w-xs">
                        বাম পাশে পার্সেলের তথ্য দিন এবং &quot;খরচ হিসাব করুন&quot; বাটনে ক্লিক করুন
                      </p>
                    </div>
                  </FadeUp>
                ) : result ? (
                  <>
                    {/* Result Card */}
                    <FadeUp>
                      <Card className="glass-card border-primary/20 ring-1 ring-primary/10 overflow-hidden">
                        <div className="bg-gradient-to-r from-primary/10 via-secondary to-primary/5 px-6 py-4 border-b border-border">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                              খরচের বিবরণ
                            </h3>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleRecalculate}
                              className="text-xs text-muted-foreground"
                            >
                              পুনরায় হিসাব করুন
                            </Button>
                          </div>
                        </div>
                        <CardContent className="p-6 space-y-4">
                          {/* Line items */}
                          <div className="space-y-3">
                            <div className="flex items-center justify-between py-2">
                              <span className="text-sm text-muted-foreground">বেস চার্জ</span>
                              <span className="font-semibold">{formatBDT(result.baseCharge)}</span>
                            </div>

                            {result.extraWeight > 0 && (
                              <div className="flex items-center justify-between py-2">
                                <span className="text-sm text-muted-foreground">
                                  অতিরিক্ত ওজন চার্জ
                                  <span className="text-xs ml-1">
                                    ({result.extraWeight.toFixed(1)} kg × {formatBDT(result.extraPerKg)})
                                  </span>
                                </span>
                                <span className="font-semibold">{formatBDT(result.extraWeightCost)}</span>
                              </div>
                            )}

                            {codNum > 0 && (
                              <div className="flex items-center justify-between py-2">
                                <span className="text-sm text-muted-foreground">
                                  COD চার্জ
                                  <span className="text-xs ml-1">
                                    ({result.codRate} on {formatBDT(codNum)})
                                  </span>
                                </span>
                                <span className="font-semibold">{formatBDT(result.codCharge)}</span>
                              </div>
                            )}
                          </div>

                          {/* Divider */}
                          <div className="section-divider" />

                          {/* Total */}
                          <div className="flex items-center justify-between py-2">
                            <span className="text-lg font-bold">মোট খরচ</span>
                            <span className="text-2xl font-extrabold text-gradient">
                              {formatBDT(result.totalCharge)}
                            </span>
                          </div>

                          {/* Additional info */}
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/50">
                              <Clock className="h-4 w-4 text-primary shrink-0" />
                              <div>
                                <p className="text-[10px] text-muted-foreground uppercase">আনুমানিক ডেলিভারি</p>
                                <p className="text-sm font-semibold">{result.estimatedTime}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/50">
                              <Zap className="h-4 w-4 text-amber-500 shrink-0" />
                              <div>
                                <p className="text-[10px] text-muted-foreground uppercase">সেটেলমেন্ট</p>
                                <p className="text-sm font-semibold">২৪ ঘন্টায়</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </FadeUp>

                    {/* Quick info cards */}
                    <FadeUp delay={2}>
                      <div className="grid grid-cols-2 gap-3">
                        <Card className="glass-card">
                          <CardContent className="p-4 text-center">
                            <MapPin className="h-5 w-5 text-primary mx-auto mb-2" />
                            <p className="text-xs text-muted-foreground">জোন</p>
                            <p className="text-sm font-bold">{zone === 'dhaka' ? 'ঢাকার ভিতরে' : 'সারাদেশ'}</p>
                          </CardContent>
                        </Card>
                        <Card className="glass-card">
                          <CardContent className="p-4 text-center">
                            <Truck className="h-5 w-5 text-primary mx-auto mb-2" />
                            <p className="text-xs text-muted-foreground">সার্ভিস</p>
                            <p className="text-sm font-bold">{serviceLabels[effectiveService]}</p>
                          </CardContent>
                        </Card>
                      </div>
                    </FadeUp>
                  </>
                ) : null}
              </div>
            </Section>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== SECTION 4: Quick Reference Table ===== */}
      <Section className="py-16 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              দ্রুত <span className="text-gradient">রেফারেন্স টেবিল</span>
            </h2>
            <p className="text-muted-foreground">
              সব সার্ভিসের বেস প্রাইসিং এক নজরে
            </p>
          </FadeUp>

          <FadeUp delay={1}>
            <Card className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="font-semibold">জোন</TableHead>
                      <TableHead className="font-semibold">সার্ভিস</TableHead>
                      <TableHead className="font-semibold">বেস চার্জ</TableHead>
                      <TableHead className="font-semibold">অতিরিক্ত/কেজি</TableHead>
                      <TableHead className="font-semibold">সময়</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quickRefData.map((row, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{row.zone}</TableCell>
                        <TableCell>{row.service}</TableCell>
                        <TableCell className="font-mono">{formatBDT(row.base)}</TableCell>
                        <TableCell className="font-mono">{formatBDT(row.extra)}</TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-primary" />
                            {row.time}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <CardContent className="px-6 py-3 border-t border-border">
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <DollarSign className="h-3.5 w-3.5" />
                  COD চার্জ: ৳০-১,০০০ এ ১.৫% | ৳১,০০০-৫,০০০ এ ১% | ৳৫,০০০+ এ ০.৭৫% (সর্বনিম্ন ৳১০)
                </p>
              </CardContent>
            </Card>
          </FadeUp>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ===== SECTION 5: CTA ===== */}
      <Section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <div className="relative rounded-2xl overflow-hidden p-8 sm:p-12 bg-gradient-to-br from-primary/10 via-secondary to-primary/5 border border-primary/20">
              <div className="absolute inset-0 route-pattern pointer-events-none opacity-50" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                  সেরা রেটে শিপিং <span className="text-gradient">শুরু করুন</span>
                </h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  আজই মার্চেন্ট হিসেবে রেজিস্ট্রেশন করুন এবং সেরা রেটে শিপিং শুরু করুন
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                    onClick={() => navigate('merchant')}
                  >
                    রেজিস্ট্রেশন করুন
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => navigate('home')}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    হোমে ফিরে যান
                  </Button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </Section>
    </main>
  );
}