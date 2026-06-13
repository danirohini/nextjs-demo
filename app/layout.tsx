import '../styles/globals.css';
import React from 'react';
import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

export const metadata: Metadata = {
  title: {
    default: 'IIIT Pune — Indian Institute of Information Technology',
    template: '%s | IIIT Pune',
  },
  description:
    'Indian Institute of Information Technology (IIIT) Pune — a Not-for-profit Public Private Partnership (N-PPP) institute under the Ministry of Education, Government of India, located in Talegaon Dabhade, Pune, Maharashtra.',
  keywords: ['IIIT Pune', 'IIIT', 'information technology', 'B.Tech', 'engineering college', 'Pune', 'Talegaon Dabhade', 'Ministry of Education'],
  authors: [{ name: 'IIIT Pune' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'IIIT Pune',
    title: 'IIIT Pune — Indian Institute of Information Technology',
    description:
      'Indian Institute of Information Technology (IIIT) Pune — shaping tomorrow\'s technology leaders under MoE, Government of India.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IIIT Pune — Indian Institute of Information Technology',
    description:
      'Indian Institute of Information Technology (IIIT) Pune — shaping tomorrow\'s technology leaders under MoE, Government of India.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: '/favicon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
