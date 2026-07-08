import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Bengali } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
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

const bengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "নাগাদফাস্ট — বাংলাদেশের সবচেয়ে স্মার্ট কুরিয়ার ও লজিস্টিকস প্ল্যাটফর্ম",
  description:
    "নাগাদফাস্ট দিচ্ছে বাংলাদেশের জন্য স্মার্ট লজিস্টিকস সমাধান। রিয়েল-টাইম ট্র্যাকিং, AI-পাওয়ার্ড রুট অপটিমাইজেশন, COD ম্যানেজমেন্ট এবং এন্টারপ্রাইজ-গ্রেড কুরিয়ার সলিউশন। ৬৪ জেলা, ১০,০০০+ মার্চেন্ট, লক্ষ লক্ষ পার্সেল ডেলিভারি।",
  keywords: [
    "নাগাদফাস্ট",
    "কুরিয়ার",
    "লজিস্টিকস",
    "বাংলাদেশ",
    "পার্সেল ডেলিভারি",
    "COD",
    "ই-কমার্স",
    "মার্চেন্ট",
    "রাইডার",
    "ট্র্যাকিং",
    "সেম-ডে ডেলিভারি",
    "NagadFast",
    "courier Bangladesh",
  ],
  authors: [{ name: "NagadFast" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "নাগাদফাস্ট — বাংলাদেশের সবচেয়ে স্মার্ট কুরিয়ার প্ল্যাটফর্ম",
    description:
      "AI-পাওয়ার্ড কুরিয়ার ও লজিস্টিকস প্ল্যাটফর্ম। রিয়েল-টাইম ট্র্যাকিং, স্মার্ট রুট অপটিমাইজেশন, ৬৪ জেলায় COD ম্যানেজমেন্ট।",
    url: "https://nagadfast.com.bd",
    siteName: "NagadFast",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jakarta.variable} ${bengali.variable} font-[family-name:var(--font-bengali),var(--font-geist-sans)] antialiased`}
      >
        <ThemeProvider>
          <TooltipProvider delayDuration={200}>
            {children}
          </TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}