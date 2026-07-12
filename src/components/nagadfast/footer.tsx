'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
} from 'lucide-react';
import { useAppStore, type PublicPage } from '@/lib/store';

interface FooterLink {
  label: string;
  pageId?: PublicPage;
  href?: string;
}

const serviceLinks: FooterLink[] = [
  { label: 'সেম-ডে ডেলিভারি', pageId: 'pricing' },
  { label: 'নেক্সট ডে ডেলিভারি', pageId: 'pricing' },
  { label: 'রেগুলার ডেলিভারি', pageId: 'pricing' },
  { label: 'COD কালেকশন', pageId: 'pricing' },
  { label: 'এসএমই সলিউশন', pageId: 'merchant' },
  { label: 'এন্টারপ্রাইজ সলিউশন', pageId: 'enterprise' },
];

const companyLinks: FooterLink[] = [
  { label: 'আমাদের সম্পর্কে', pageId: 'about' },
  { label: 'ক্যারিয়ার', pageId: 'career' },
  { label: 'ব্লগ', pageId: 'blog' },
  { label: 'ইনভেস্টর', pageId: 'investor' },
  { label: 'প্রেস রিলিজ', pageId: 'about' },
  { label: 'যোগাযোগ', pageId: 'contact' },
];

const supportLinks: FooterLink[] = [
  { label: 'সাহায্য কেন্দ্র', pageId: 'contact' },
  { label: 'ডেভেলপার API', pageId: 'developer' },
  { label: 'শিপিং ক্যালকুলেটর', pageId: 'calculator' },
  { label: 'শর্তাবলী', pageId: 'about' },
  { label: 'গোপনীয়তা নীতি', pageId: 'about' },
  { label: 'রিফান্ড পলিসি', pageId: 'about' },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'X (Twitter)' },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const navigate = useAppStore((s) => s.navigate);

  const handleLinkClick = (link: FooterLink) => {
    if (link.pageId) navigate(link.pageId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <footer ref={ref} className="bg-foreground text-primary-foreground mt-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#C41E3A] shadow-lg shadow-primary/20">
                <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-extrabold">
                <span style={{ color: '#F26522' }}>নগদ</span><span style={{ color: '#C41E3A' }}>ফাস্ট</span>
              </span>
            </div>

            <p className="text-sm text-primary-foreground/40 leading-relaxed mb-6 max-w-xs">
              বাংলাদেশের সবচেয়ে স্মার্ট কুরিয়ার ও লজিস্টিকস প্ল্যাটফর্ম। দ্রুত সর্বত্র নির্ভরযোগ্য।
            </p>

            {/* Sister Concerns */}
            <div className="mb-6">
              <p className="text-xs font-bold text-primary-foreground/50 uppercase tracking-wider mb-2.5">
                সিস্টার কনসার্ন
              </p>
              <div className="flex flex-wrap gap-2">
                {['নাগাদমার্ট', 'নাগাদএক্সপ্রেস', 'নাগাদ প্রেস', 'নাগাদ নিউজ ২৪', 'নাগাদ রিয়েল এস্টেট'].map((s) => (
                  <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground/40">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-3 text-sm text-primary-foreground/40 mb-6">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span>House # 29, Road # 35, Sector # 07, Uttara, Dhaka 1230, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+৮৮০ ১৭৭৭-০২০৪৭৫</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>info@nagadfast.com</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="h-9 w-9 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10 flex items-center justify-center text-primary-foreground/40 hover:text-primary hover:bg-primary/10 hover:border-primary/20 transition-all"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - সার্ভিস */}
          <div>
            <h4 className="text-sm font-bold text-primary-foreground mb-5 uppercase tracking-wider">
              সার্ভিস
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link)}
                    className="text-sm text-primary-foreground/40 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - কোম্পানি */}
          <div>
            <h4 className="text-sm font-bold text-primary-foreground mb-5 uppercase tracking-wider">
              কোম্পানি
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link)}
                    className="text-sm text-primary-foreground/40 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - সাপোর্ট */}
          <div>
            <h4 className="text-sm font-bold text-primary-foreground mb-5 uppercase tracking-wider">
              সাপোর্ট
            </h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link)}
                    className="text-sm text-primary-foreground/40 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Bottom bar */}
      <Separator className="bg-primary-foreground/10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-primary-foreground/30">
            © ২০২৫ নগদফাস্ট। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p className="text-sm text-primary-foreground/30">
            বিকাশ | নগদ | রকেট | ক্রেডিট/ডেবিট কার্ড
          </p>
        </div>
      </div>
    </footer>
  );
}