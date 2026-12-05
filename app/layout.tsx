import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  icons: { icon: { url: '/favicon.png', type: 'image/png', sizes: '96x96' } },
  title: 'Cookie Dojo | Boutique Custom Treats — St. Johns County, FL',
  description:
    'Cookie Dojo creates boutique handcrafted treats in St. Johns County, FL 32259. Custom edible image treats, cakesicles, dipped Oreos, rice crispy treats, candy sushi, and corporate gifting. Local pickup available by appointment.',
  keywords: [
    'cookie dojo',
    'st johns county bakery',
    'custom edible image treats',
    'custom cookies st johns',
    'corporate gifting st johns',
    'graduation treats florida',
    'rice crispy treats',
    'candy sushi',
    'cakesicles',
    'boutique treats 32259',
  ],
  openGraph: {
    title: 'Cookie Dojo — Boutique Custom Treats',
    description:
      'Handcrafted boutique treats, corporate gifting, and custom edible image desserts from St. Johns County, FL 32259.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
