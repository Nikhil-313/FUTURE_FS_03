import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { AuthProvider } from '@/components/auth-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Starbucks - Premium Coffee Experience | Your Third Place',
  description: 'Experience exceptional coffee with Starbucks. Premium coffee blends, handcrafted beverages, and warm community atmosphere. Find your perfect cup today.',
  keywords: 'coffee, premium coffee, starbucks, specialty drinks, coffee shop',
  authors: [{ name: 'Starbucks Team' }],
  openGraph: {
    title: 'Starbucks - Premium Coffee Experience',
    description: 'Experience exceptional coffee with Starbucks. Premium coffee blends and handcrafted beverages.',
    url: 'https://starbucks.com',
    siteName: 'Starbucks',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    title: 'Starbucks - Premium Coffee Experience',
    description: 'Experience exceptional coffee with Starbucks. Premium coffee blends and handcrafted beverages.',
    creator: '@starbucks',
    site: '@starbucks',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}