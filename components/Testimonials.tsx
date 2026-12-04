'use client';

import { useState } from 'react';
import websiteData from '@/data/websiteData.json';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonialsData = (websiteData as any)?.categories?.Yoga?.sections?.Testimonials?.variants?.YogaTestimonials1;

  if (!testimonialsData) return null;

  const testimonials = testimonialsData.items;

  const handlePrevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-[#FAF8F5] py-10 sm:py-14 lg:py-16 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="mb-7 sm:mb-10 flex flex-col items-center text-center md:items-start md:text-left">
          <div className="flex items-center gap-3 mb-2.5">
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
              {testimonialsData.badge}
            </span>
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-[52px] leading-[1.1] tracking-tight font-normal mb-2.5"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span className="text-[#0D3829]">{testimonialsData.titleLine1}</span>{' '}
            <span className="text-[#4E7655]">{testimonialsData.titleLine2}</span>
          </h2>

          <p className="text-[13.5px] sm:text-[15.5px] leading-[1.55] text-[#244734] font-normal max-w-[460px]">
            {testimonialsData.description}
          </p>
        </div>

        <div className="block md:hidden">
          <div className="flex items-center justify-center gap-2.5">
            {testimonials.length > 1 && (
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}

            <div className="flex-1 max-w-[300px] bg-white rounded-[20px] border border-[#E5DEC9] shadow-sm p-5 flex flex-col justify-between items-center text-center min-h-[210px] transition-all duration-300">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center gap-1 mb-3 text-[#A67C2F]">
                  {[...Array(testimonials[activeIndex]?.rating || 5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>

                <p className="text-[13.5px] leading-[1.6] text-[#294636] font-normal mb-4">
                  {testimonials[activeIndex]?.text}
                </p>
              </div>

              <h4
                className="text-[18px] font-medium text-[#13402E] tracking-tight"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {testimonials[activeIndex]?.author}
              </h4>
            </div>

            {testimonials.length > 1 && (
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          {testimonials.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {testimonials.map((_: any, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx
                      ? 'w-6 bg-[#13402E]'
                      : 'w-2 bg-[#C59B51]/40 hover:bg-[#C59B51]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-7 lg:gap-10 pt-1">
          {testimonials.map((item: any, index: number) => {
            const ratingCount = item.rating || 5;
            return (
              <div
                key={item.id || index}
                className="bg-white rounded-[20px] border border-[#E5DEC9]/80 p-6 shadow-xs flex flex-col justify-between items-start"
              >
                <div>
                  <div className="flex items-center gap-1 mb-3.5 text-[#A67C2F]">
                    {[...Array(ratingCount)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-[17px] h-[17px] fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#294636] font-normal mb-5">
                    {item.text}
                  </p>
                </div>

                <h4
                  className="text-[19px] sm:text-[20px] font-medium text-[#13402E] tracking-tight"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.author}
                </h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
