import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Regal MES Consultancy | Architecture & Civil Engineering Excellence',
  description: 'Leading MES consultancy delivering precision and innovation in architecture and civil engineering projects worldwide.',
  keywords: 'MES, Manufacturing Execution Systems, civil engineering, architecture, consultancy, digital twin, construction',
  authors: [{ name: 'Regal MES Consultancy' }],
  openGraph: {
    title: 'Regal MES Consultancy',
    description: 'Delivering precision and excellence in MES consulting for architecture and civil engineering.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/assets/crest.svg" />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
