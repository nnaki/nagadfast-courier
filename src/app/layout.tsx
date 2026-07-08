import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NagadFast — Bangladesh's Smartest Courier & Logistics Platform",
  description:
    "NagadFast delivers intelligent logistics for Bangladesh. Real-time tracking, AI-powered route optimization, COD management, and enterprise-grade courier solutions. 64 districts, 10,000+ merchants, millions of parcels delivered.",
  keywords: [
    "NagadFast",
    "courier",
    "logistics",
    "Bangladesh",
    "parcel delivery",
    "COD",
    "e-commerce",
    "merchant",
    "rider",
    "tracking",
    "NagadMart",
    "same-day delivery",
  ],
  authors: [{ name: "NagadFast" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "NagadFast — Bangladesh's Smartest Courier & Logistics Platform",
    description:
      "AI-powered courier & logistics platform. Real-time tracking, smart route optimization, COD management across all 64 districts.",
    url: "https://nagadfast.com.bd",
    siteName: "NagadFast",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NagadFast — Smart Logistics for Bangladesh",
    description:
      "AI-powered courier & logistics platform. Real-time tracking, smart route optimization, COD management across all 64 districts.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jakarta.variable} antialiased`}
      >
        <TooltipProvider delayDuration={200}>
          {children}
        </TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}