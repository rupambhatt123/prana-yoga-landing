'use client';

import Link from 'next/link';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/websiteData';

const websiteData = rawData as WebsiteData;

export default function HeroSection() {
  const heroData = websiteData?.categories?.Yoga?.sections?.Hero?.variants?.YogaHero1;
  const headerCta = websiteData?.categories?.Yoga?.sections?.Header?.variants?.YogaHeader1?.ctaButton;

  if (!heroData) return null;

  return (
    <section className="relative w-full bg-[#FAF8F5] overflow-hidden">
      {/* Mobile View: Full Uncropped Photo + Text Below */}
      <div className="block sm:hidden">
        <div className="w-full overflow-hidden bg-[#ECE7DF]">
          <img
            src={heroData.backgroundImage}
            alt={heroData.titleLine1}
            className="w-full h-auto object-contain block"
          />
        </div>

        <div className="px-5 py-7 flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5 mb-2.5">
            <div className="w-8 h-[1.5px] bg-[#C59B51]" />
            <span className="text-[10.5px] uppercase tracking-[0.22em] font-semibold text-[#2E4738]">
              {heroData.badge}
            </span>
            <div className="w-8 h-[1.5px] bg-[#C59B51]" />
          </div>

          <h1
            className="text-3xl leading-[1.1] tracking-tight mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span className="block font-semibold text-[#143928]">
              {heroData.titleLine1}
            </span>
            <span className="block italic font-normal text-[#4E7655] mt-0.5">
              {heroData.titleLine2}
            </span>
          </h1>

          <p className="text-[13.5px] leading-[1.6] text-[#2F4A3B] mb-5 max-w-[340px]">
            {heroData.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            {headerCta && (
              <Link
                href={headerCta.path}
                className="inline-flex items-center gap-2.5 bg-[#2A4432] hover:bg-[#1D3224] text-white pl-5 pr-1.5 py-2 rounded-full transition-all duration-300 shadow-sm group"
              >
                <span className="text-xs font-medium tracking-wide">{headerCta.text}</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#2A4432] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            )}

            <Link
              href="#classes"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#2A4432]/30 bg-white hover:bg-[#F3EFE8] text-[#143928] text-xs font-medium transition-colors"
            >
              Explore Classes
            </Link>
          </div>
        </div>
      </div>

      {/* Tablet & Desktop View */}
      <div className="hidden sm:flex relative w-full min-h-[540px] lg:aspect-[16/7.5] lg:max-h-[760px] items-center">
        <img
          src={heroData.backgroundImage}
          alt={heroData.titleLine1}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-10 lg:px-14 py-16">
          <div className="max-w-[600px] flex flex-col items-start text-left">
            <div className="flex items-center gap-3 mb-3.5">
              <div className="w-10 h-[1.5px] bg-[#C59B51]" />
              <span className="text-xs uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
                {heroData.badge}
              </span>
            </div>

            <h1
              className="text-5xl lg:text-[68px] leading-[1.08] tracking-tight mb-5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              <span className="block font-semibold text-[#143928]">
                {heroData.titleLine1}
              </span>
              <span className="block italic font-normal text-[#4E7655] mt-1">
                {heroData.titleLine2}
              </span>
            </h1>

            <p className="text-[16.5px] leading-[1.65] text-[#2F4A3B] mb-7 max-w-[500px]">
              {heroData.description}
            </p>

            <div className="flex flex-wrap items-center justify-start gap-3.5">
              {headerCta && (
                <Link
                  href={headerCta.path}
                  className="inline-flex items-center gap-3 bg-[#2A4432] hover:bg-[#1D3224] text-white pl-6 pr-2 py-2.5 rounded-full transition-all duration-300 shadow-sm group"
                >
                  <span className="text-sm font-medium tracking-wide">{headerCta.text}</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#2A4432] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              )}

              <Link
                href="#classes"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-[#2A4432]/30 bg-white/80 hover:bg-white text-[#143928] text-sm font-medium transition-colors"
              >
                Explore Classes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
