'use client';

import Link from 'next/link';
import websiteData from '@/data/websiteData.json';

export default function About() {
  const aboutData = (websiteData as any)?.categories?.Yoga?.sections?.About?.variants?.YogaAbout1;

  if (!aboutData) return null;

  return (
    <section className="relative bg-[#FAF8F5] py-10 sm:py-14 lg:py-16 overflow-hidden">
      {aboutData.motifImage && (
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[240px] sm:w-[380px] h-[380px] pointer-events-none opacity-20 bg-no-repeat bg-right bg-contain"
          style={{ backgroundImage: `url('${aboutData.motifImage}')` }}
        />
      )}

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 relative max-w-[460px] mx-auto lg:max-w-none w-full">
            <div className="absolute -top-2.5 -left-2.5 sm:-top-3 sm:-left-3 w-24 sm:w-36 h-24 sm:h-36 rounded-[20px] sm:rounded-[24px] bg-[#5B7966] -z-0" />
            <div className="relative z-10 rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-sm aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] bg-[#ECE7DF]">
              <img
                src={aboutData.image}
                alt={aboutData.badge}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
              <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
              <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
                {aboutData.badge}
              </span>
              <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51] lg:hidden" />
            </div>

            <h2
              className="text-2xl sm:text-4xl lg:text-[46px] leading-[1.14] text-[#143928] font-normal mb-3.5 sm:mb-4"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Rooted in Tradition, Guided with Compassion
            </h2>

            <p className="text-[14px] sm:text-[15.5px] leading-[1.65] text-[#355041] mb-5 sm:mb-6 max-w-[540px]">
              {aboutData.description}
            </p>

            <Link
              href={aboutData.ctaLink}
              className="inline-flex items-center gap-3 bg-[#B58542] hover:bg-[#9E7132] text-white pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-sm group"
            >
              <span className="text-xs sm:text-sm font-medium tracking-wide">{aboutData.ctaText}</span>
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#B58542] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}