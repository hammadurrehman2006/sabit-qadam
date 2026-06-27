import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalChatWidget from "@/components/GlobalChatWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SabitQadam — Smart Scanning. Firm Foundations.",
    template: "%s | SabitQadam",
  },
  description:
    "Pakistan's first AI-powered custom orthopedic insole platform. Advanced 3D foot scanning and precision-engineered insoles for your unique gait.",
  keywords: [
    "orthopedic insoles",
    "custom insoles",
    "3D foot scanning",
    "gait analysis",
    "Pakistan",
    "SabitQadam",
    "foot health",
  ],
  authors: [{ name: "SabitQadam" }],
  openGraph: {
    title: "SabitQadam — Smart Scanning. Firm Foundations.",
    description:
      "Pakistan's first AI-powered custom orthopedic insole platform.",
    siteName: "SabitQadam",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SabitQadam — Smart Scanning. Firm Foundations.",
    description:
      "Pakistan's first AI-powered custom orthopedic insole platform.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050a0e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col font-sans text-on-background bg-background antialiased overflow-x-hidden">
        <Navbar />
        {/* Main Content Area with exact margin-mobile (20px) and margin-desktop (40px) */}
        <main className="flex-1 w-full mx-auto max-w-[1440px] px-[20px] md:px-[40px] pt-16 relative z-10">
          {children}
        </main>
        <Footer />
        <GlobalChatWidget />
      </body>
    </html>
  );
}
