'use client';

import { useState } from 'react';
import Link from 'next/link';
import websiteData from '@/data/websiteData.json';

export default function ClassesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const classesData = (websiteData as any)?.categories?.Yoga?.sections?.Classes?.variants?.YogaClasses1;

  if (!classesData) return null;

  const items = classesData.items;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>, href?: string) => {
    const targetHref = href || '#contact';
    if (targetHref.startsWith('#')) {
      const targetEl = document.getElementById(targetHref.slice(1));
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="relative bg-[#F3EFE8] py-10 sm:py-14 lg:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-7 sm:mb-10">
          <div className="flex items-center gap-3 mb-2.5">
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
              {classesData.badge}
            </span>
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
          </div>

          <h2
            className="text-2xl sm:text-4xl lg:text-[48px] leading-[1.12] tracking-tight mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span className="block font-semibold text-[#143928]">{classesData.titleLine1}</span>
            <span className="block italic font-normal text-[#587B66] mt-0.5">{classesData.titleLine2}</span>
          </h2>

          <p className="text-[13.5px] sm:text-[15px] leading-[1.6] text-[#355041] max-w-[640px]">
            {classesData.description}
          </p>
        </div>

        <div className="block md:hidden">
          <div className="flex items-center justify-center gap-2.5">
            {items.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous service"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}

            <div className="flex-1 max-w-[290px] bg-white rounded-[20px] overflow-hidden shadow-sm border border-[#E5DEC9]">
              <div className="aspect-[16/10] bg-[#ECE7DF] overflow-hidden">
                <img
                  src={items[activeIndex]?.image}
                  alt={items[activeIndex]?.title}
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />
              </div>
              <div className="p-4 text-center flex flex-col items-center">
                <h3
                  className="text-xl text-[#143928] font-medium mb-1.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {items[activeIndex]?.title}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[#3D5244] mb-3.5 line-clamp-2">
                  {items[activeIndex]?.description}
                </p>
                <Link
                  href={items[activeIndex]?.ctaLink || '#contact'}
                  onClick={(e) => handleBookClick(e, items[activeIndex]?.ctaLink)}
                  className="inline-flex items-center gap-2 bg-[#2A4432] text-white px-5 py-2 rounded-full text-xs font-medium"
                >
                  <span>{items[activeIndex]?.ctaText}</span>
                </Link>
              </div>
            </div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next service"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {items.map((_: any, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to service ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-[#143928]' : 'w-2 bg-[#C59B51]/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item: any) => (
            <div
              key={item.id}
              className="group bg-white rounded-[20px] overflow-hidden shadow-sm border border-[#E5DEC9]/80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#ECE7DF]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3
                    className="text-xl text-[#143928] font-medium mb-1.5"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-[#3D5244]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-1">
                <Link
                  href={item.ctaLink || '#contact'}
                  onClick={(e) => handleBookClick(e, item.ctaLink)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B58542] hover:text-[#143928] transition-colors"
                >
                  <span>{item.ctaText}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}