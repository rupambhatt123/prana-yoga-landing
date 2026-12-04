import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/websiteData';
import './globals.css';

const websiteData = rawData as WebsiteData;

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: websiteData.common.siteName,
  description: websiteData.categories.Yoga.sections.Hero.variants.YogaHero1.description,
};

const sharedHeaderMap: Record<string, React.ComponentType> = {
  YogaHeader1: Navbar,
};

const sharedFooterMap: Record<string, React.ComponentType> = {
  YogaFooter1: Footer,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sharedConfig =
    websiteData?.categories?.Yoga?.templateComponents?.['template-1']?.shared;

  const HeaderComponent = sharedConfig?.Header
    ? sharedHeaderMap[sharedConfig.Header]
    : null;

  const FooterComponent = sharedConfig?.Footer
    ? sharedFooterMap[sharedConfig.Footer]
    : null;

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-[#FAF8F5] text-[#173727] antialiased flex flex-col min-h-screen">
        {HeaderComponent && <HeaderComponent />}
        <div className="flex-grow">
          {children}
        </div>
        {FooterComponent && <FooterComponent />}
      </body>
    </html>
  );
}