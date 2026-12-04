'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/websiteData';

const websiteData = rawData as WebsiteData;

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState<string>('');

  const headerData = websiteData?.categories?.Yoga?.sections?.Header?.variants?.YogaHeader1;
  const siteName = websiteData?.common?.siteName;

  if (!headerData) return null;

  const navLinks = headerData.navLinks;
  const ctaButton = headerData.ctaButton;

  useEffect(() => {
    const allPaths = [
      ...(navLinks?.map((item) => item.path) || []),
      ...(ctaButton?.path ? [ctaButton.path] : []),
    ];

    if (allPaths.length === 0) return;

    setActivePath(allPaths[0]);

    const sectionIds = allPaths
      .map((path) => path.replace('#', ''))
      .filter(Boolean);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (isAtBottom && sectionIds.length > 0) {
        setActivePath(`#${sectionIds[sectionIds.length - 1]}`);
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActivePath(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks, ctaButton]);

  const isCtaActive = ctaButton ? activePath === ctaButton.path : false;

  return (
    <header className="sticky top-0 left-0 w-full z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6DFD3]/70">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-3.5 flex items-center justify-between gap-4">
        {headerData.logo && (
          <Link
            href={navLinks?.[0]?.path || '#home'}
            onClick={() => setActivePath(navLinks?.[0]?.path || '#home')}
            className="inline-flex items-center shrink-0 cursor-pointer"
          >
            <Image
              src={headerData.logo}
              alt={siteName}
              width={240}
              height={80}
              priority
              className="h-11 sm:h-16 md:h-[72px] w-auto object-contain"
            />
          </Link>
        )}

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks?.map((item, idx) => {
            const isActive = activePath === item.path;
            return (
              <Link
                key={idx}
                href={item.path}
                onClick={() => setActivePath(item.path)}
                className={`relative py-1.5 text-[15px] transition-colors ${
                  isActive
                    ? 'text-[#B28243] font-semibold'
                    : 'text-[#1E382B] font-medium hover:text-[#B28243]'
                }`}
              >
                <span>{item.title}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-[#B28243]" />
                )}
              </Link>
            );
          })}
        </nav>

        {ctaButton && (
          <div className="hidden lg:block shrink-0">
            <Link
              href={ctaButton.path}
              onClick={() => setActivePath(ctaButton.path)}
              className={`inline-flex items-center gap-2.5 text-white text-[14px] font-medium px-6 py-2.5 rounded-full transition-all duration-300 shadow-xs ${
                isCtaActive
                  ? 'bg-[#B58542] ring-2 ring-[#B58542]/40'
                  : 'bg-[#2A4432] hover:bg-[#1E3425]'
              }`}
            >
              <span>{ctaButton.text}</span>
            </Link>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden text-[#1E382B] hover:text-[#B28243] transition p-2 rounded-full focus:outline-none cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-t border-[#E6DFD3] px-5 py-5 space-y-4 shadow-lg max-h-[calc(100vh-76px)] overflow-y-auto">
          <nav className="flex flex-col space-y-1.5">
            {navLinks?.map((item, idx) => {
              const isActive = activePath === item.path;
              return (
                <Link
                  key={idx}
                  href={item.path}
                  onClick={() => {
                    setActivePath(item.path);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-[15.5px] transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#2A4432]/10 text-[#143928] font-semibold'
                      : 'text-[#1E382B] font-medium hover:bg-[#F3EFE8] hover:text-[#B28243]'
                  }`}
                >
                  <span>{item.title}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#B28243]" />}
                </Link>
              );
            })}
          </nav>

          {ctaButton && (
            <div className="pt-2 border-t border-[#E6DFD3]">
              <Link
                href={ctaButton.path}
                onClick={() => {
                  setActivePath(ctaButton.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-center text-white text-[14.5px] font-medium px-5 py-3 rounded-full transition-all duration-300 ${
                  isCtaActive
                    ? 'bg-[#B58542] ring-2 ring-[#B58542]/40'
                    : 'bg-[#2A4432] hover:bg-[#1E3425]'
                }`}
              >
                {ctaButton.text}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}