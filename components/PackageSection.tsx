'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import websiteData from '@/data/websiteData.json';

export default function PackageSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const packagesData = (websiteData as any)?.categories?.Yoga?.sections?.Packages?.variants?.YogaPackages1;

  if (!packagesData) return null;

  const plans = packagesData.plans;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? plans.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === plans.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#F3EFE8] py-10 sm:py-14 lg:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center mb-7 sm:mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
              {packagesData.badge}
            </span>
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
          </div>

          <h2
            className="text-2xl sm:text-4xl lg:text-[46px] leading-[1.1] text-[#143928] font-semibold mb-2"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {packagesData.title}
          </h2>

          <p className="text-[13.5px] sm:text-[15px] leading-[1.55] text-[#355041] max-w-[620px]">
            {packagesData.description}
          </p>
        </div>

        <div className="block md:hidden">
          <div className="flex items-center justify-center gap-2.5">
            {plans.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous package"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}

            <div className="flex-1 max-w-[300px] bg-white rounded-[20px] overflow-hidden border border-[#E5DEC9] shadow-sm p-4 flex flex-col justify-between">
              <div>
                <div className="h-32 rounded-[14px] overflow-hidden mb-3.5 bg-[#ECE7DF]">
                  <img
                    src={plans[activeIndex]?.image}
                    alt={plans[activeIndex]?.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3
                  className="text-xl text-[#143928] font-semibold mb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {plans[activeIndex]?.title}
                </h3>

                <p className="text-[12.5px] text-[#3D5244] mb-3 line-clamp-2">
                  {plans[activeIndex]?.subtitle}
                </p>

                <div className="flex items-baseline gap-1 mb-3.5 pb-3 border-b border-[#ECE5D8]">
                  <span className="text-2xl font-bold text-[#143928]">₹{plans[activeIndex]?.price}</span>
                  <span className="text-xs text-[#587B66]">/ {plans[activeIndex]?.period}</span>
                </div>

                <ul className="space-y-2 mb-4">
                  {plans[activeIndex]?.features?.map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-[12.5px] text-[#2F4A3B]">
                      <Check className="w-3.5 h-3.5 text-[#B58542] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="#contact"
                className="w-full text-center bg-[#2A4432] hover:bg-[#1E3425] text-white py-2.5 rounded-full text-xs font-medium transition-colors"
              >
                Choose Plan
              </Link>
            </div>

            {plans.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next package"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          {plans.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {plans.map((_: any, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to package ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-[#143928]' : 'w-2 bg-[#C59B51]/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan: any) => (
            <div
              key={plan.id}
              className="group bg-white hover:bg-[#173727] text-[#143928] hover:text-white rounded-[22px] p-5 lg:p-6 border border-[#E5DEC9] hover:border-[#173727] shadow-sm hover:shadow-lg flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="h-36 lg:h-40 rounded-[14px] overflow-hidden mb-4 bg-[#ECE7DF]">
                  <img
                    src={plan.image}
                    alt={plan.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <h3
                  className="text-xl lg:text-2xl font-semibold mb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {plan.title}
                </h3>

                <p className="text-[13px] text-[#3D5244] group-hover:text-white/80 mb-3.5 transition-colors">
                  {plan.subtitle}
                </p>

                <div className="flex items-baseline gap-1.5 mb-4 pb-3.5 border-b border-[#ECE5D8] group-hover:border-white/15 transition-colors">
                  <span className="text-3xl font-bold">₹{plan.price}</span>
                  <span className="text-xs text-[#587B66] group-hover:text-white/75 transition-colors">
                    / {plan.period}
                  </span>
                </div>

                <ul className="space-y-2 mb-5">
                  {plan.features?.map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-[13px]">
                      <Check className="w-3.5 h-3.5 text-[#B58542] group-hover:text-[#C59B51] shrink-0 mt-0.5 transition-colors" />
                      <span className="text-[#2F4A3B] group-hover:text-white/90 transition-colors">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="#contact"
                className="w-full text-center py-2.5 rounded-full text-xs sm:text-sm font-medium bg-[#2A4432] group-hover:bg-[#C59B51] text-white transition-colors"
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}