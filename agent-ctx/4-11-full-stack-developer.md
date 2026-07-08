---
Task ID: 4, 11
Agent: full-stack-developer
Task: Create MerchantPage and PricingPage

Work Log:
- Created MerchantPage.tsx with 7 sections:
  - Hero banner with heading, subheading, 2 CTAs, trust stats (১০,০০০+ মার্চেন্ট, ২৪hr COD, ৬৪ জেলা)
  - Key Features grid (6 cards): unlimited pickup, COD, fast payment, dashboard, tracking, 24/7 support
  - How It Works for Merchants (4 steps with dashed line connections)
  - Merchant Pricing Preview (3 tiers: স্টার্টার/প্রফেশনাল/এন্টারপ্রাইজ) with navigate('pricing') link
  - Demo Booking Form with POST to /api/leads, sonner toast, loading state
  - Merchant Testimonials (3 cards with stars, quotes, gradient avatars)
  - Dark CTA section with 2 buttons
- Created PricingPage.tsx with 6 sections:
  - Hero with zone toggle (ঢাকার ভিতরে/বাইরে) using state
  - Delivery Pricing Table (shadcn Table) with 5 rows, 5 columns, toggle-responsive data
  - Zone-based Pricing Cards (8 divisions, 3 zones each)
  - COD Charges (3 slabs + settlement methods: বিকাশ/নগদ/ব্যাংক)
  - Additional Charges (return, weight, special handling, volumetric formula)
  - Dark CTA with calculator link and merchant link
- Cleaned up unused imports and components
- ESLint passes clean

Stage Summary:
- MerchantPage at /home/z/my-project/src/components/nagadfast/pages/MerchantPage.tsx
- PricingPage at /home/z/my-project/src/components/nagadfast/pages/PricingPage.tsx