import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import ScrollProgress from "./components/ScrollProgress";
import MobileNav from "./components/MobileNav";
import Footer from "./components/Footer";
import ScrollObserver from "./components/ScrollObserver";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://symplicare.ai"),
  title: "SympliCare AI | Care Home Operations Platform",
  description: "Designed for care home managers, shift leads, and compliance teams. SympliCare AI delivers real-time operational visibility, instant alerts, and continuous compliance monitoring.",
  keywords: ["care home management", "operations platform", "care home software", "documentation system"],
  authors: [{ name: "SympliCare" }],
  creator: "SympliCare",
  publisher: "SympliCare",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "any" },
      { url: "/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/brand/logo-mark-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/brand/favicon.ico",
    apple: "/brand/apple-icon.png",
  },
  openGraph: {
    title: "SympliCare AI — Care Home Operations Platform",
    description: "Designed for care home managers, shift leads, and compliance teams. SympliCare AI delivers real-time operational visibility, instant alerts, and continuous compliance monitoring.",
    url: "https://symplicare.ai",
    siteName: "SympliCare AI",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "SympliCare AI - Care Home Operations Platform",
        type: "image/png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SympliCare AI — Care Home Operations Platform",
    description: "Designed for care home managers, shift leads, and compliance teams. SympliCare AI delivers real-time operational visibility, instant alerts, and continuous compliance monitoring.",
    images: ["/brand/og-image.png"],
    creator: "@SympliCareAI",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://symplicare.ai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 dark:bg-[#090d16] dark:text-slate-100 overflow-x-hidden transition-colors duration-300 grain-overlay">
        <ScrollProgress />
        <Header />
        <MobileNav />
        <main id="main-content" className="flex-1 pt-16 md:pt-0">{children}</main>
        <Footer />
        <ScrollObserver />
      </body>
    </html>
  );
}
