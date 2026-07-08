'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  ArrowRight,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';

const footerLinks = {
  'Product': [
    { label: 'Merchant Portal', href: '#' },
    { label: 'Rider App', href: '#' },
    { label: 'NagadMart', href: '#nagadmart' },
    { label: 'Customer App', href: '#' },
    { label: 'Enterprise', href: '#enterprise' },
    { label: 'Pricing', href: '#merchant-solutions' },
  ],
  'Solutions': [
    { label: 'E-commerce Logistics', href: '#' },
    { label: 'COD Management', href: '#' },
    { label: 'Warehouse & Fulfillment', href: '#' },
    { label: 'Last-Mile Delivery', href: '#' },
    { label: 'AI Fraud Detection', href: '#' },
    { label: 'Payment Settlement', href: '#' },
  ],
  'Resources': [
    { label: 'Developer Portal', href: '#developers' },
    { label: 'API Documentation', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Case Studies', href: '#' },
    { label: 'Status Page', href: '#' },
  ],
  'Company': [
    { label: 'About Us', href: '#careers' },
    { label: 'Careers', href: '#careers' },
    { label: 'Press & Media', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [email, setEmail] = useState('');

  const handleNewsletter = () => {
    if (email.includes('@')) {
      toast.success('Subscribed successfully! Welcome to NagadFast.');
      setEmail('');
    } else {
      toast.error('Please enter a valid email address');
    }
  };

  return (
    <footer ref={ref} className="bg-foreground relative">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Stay in the Loop</h3>
              <p className="text-white/50 text-sm sm:text-base">Get product updates, logistics insights, and developer news. No spam, ever.</p>
            </div>
            <div className="flex gap-2 w-full max-w-md">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleNewsletter()}
                className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[oklch(0.68_0.19_50)] h-11"
              />
              <Button
                onClick={handleNewsletter}
                className="bg-gradient-to-r from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)] text-white shadow-lg shrink-0 h-11 px-5"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 mb-4 lg:mb-0">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.68_0.19_50)] to-[oklch(0.55_0.22_25)]">
                <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white">NagadFast</span>
              </div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-6 max-w-xs">
              Bangladesh&apos;s smartest courier & logistics platform. AI-powered, built for scale, 
              trusted by 10,000+ merchants.
            </p>
            <div className="space-y-2 text-sm text-white/40">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[oklch(0.68_0.19_50)]" />
                <span>Gulshan Avenue, Dhaka 1212, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[oklch(0.68_0.19_50)]" />
                <span>+880 1700-FASTBD (327823)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[oklch(0.68_0.19_50)]" />
                <span>hello@nagadfast.com.bd</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <Separator className="my-8 bg-white/10" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} NagadFast. All rights reserved. Built with ❤️ in Bangladesh.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}