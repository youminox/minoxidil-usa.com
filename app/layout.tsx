import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LazyChatWidget from '@/components/LazyChatWidget';
import AmazonClickTracker from "./AmazonClickTracker";

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  display: 'swap',
  variable: '--font-inter',
  weight: '400 700',
});

const outfit = localFont({
  src: './fonts/outfit-latin.woff2',
  display: 'swap',
  variable: '--font-outfit',
  weight: '600 800',
});

export const metadata: Metadata = {
  title: {
    default: 'Minoxidil USA — Hair & Beard Regrowth Clinical Hub',
    template: '%s | Minoxidil USA',
  },
  description:
    'Evidence-based US guides on Minoxidil for hair & beard regrowth: clinical trials, foam vs. liquid vs. cream formulas, side effects, and safe routines.',
  metadataBase: new URL('https://minoxidil-usa.com'),
  alternates: {
    canonical: 'https://minoxidil-usa.com/',
  },
  openGraph: {
    locale: 'en_US',
    type: 'website',
    siteName: 'Minoxidil USA',
    url: 'https://minoxidil-usa.com/',
    title: 'Minoxidil USA — Evidence-Based Hair & Beard Growth Hub',
    description:
      'Explore PubMed- and FDA-cited guides on Minoxidil for hair and beard growth, side effects, daily wait times, and product comparisons. Sponsored by You Minox.',
    images: [
      {
        url: 'https://minoxidil-usa.com/images/brand/you-minox.webp',
        width: 600,
        height: 472,
        alt: 'Minoxidil USA - Powered by You Minox',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'Eo980c9uw-ZN9yVjfmOxYxw5SsQtyMn7NSc4SOprwOY',
  },
  other: {
    'google-adsense-account': 'ca-pub-1070738569472471',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1070738569472471"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="font-sans flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow pt-[96px]">{children}</main>
        <Footer />
        <LazyChatWidget />
        <AmazonClickTracker />
      </body>
    </html>
  );
}
