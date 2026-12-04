'use client';

import { useState } from 'react';
import websiteData from '@/data/websiteData.json';

export default function TrainersSection() {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [desktopIndex, setDesktopIndex] = useState(0);

  const trainersData = (websiteData as any)?.categories?.Yoga?.sections?.Trainers?.variants?.YogaTrainers1;

  if (!trainersData) return null;

  const trainers = trainersData.trainers;
  const visibleDesktopCount = 3;
  const maxDesktopIndex = Math.max(0, trainers.length - visibleDesktopCount);

  const handleMobilePrev = () => {
    setMobileIndex((prev) => (prev === 0 ? trainers.length - 1 : prev - 1));
  };

  const handleMobileNext = () => {
    setMobileIndex((prev) => (prev === trainers.length - 1 ? 0 : prev + 1));
  };

  const handleDesktopPrev = () => {
    setDesktopIndex((prev) => (prev <= 0 ? maxDesktopIndex : prev - 1));
  };

  const handleDesktopNext = () => {
    setDesktopIndex((prev) => (prev >= maxDesktopIndex ? 0 : prev + 1));
  };

  const visibleDesktopTrainers = trainers.slice(
    desktopIndex,
    desktopIndex + visibleDesktopCount
  );

  return (
    <section className="bg-[#FAF8F5] py-10 sm:py-14 lg:py-16 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center mb-7 sm:mb-9">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
              {trainersData.badge}
            </span>
            <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
          </div>

          <h2
            className="text-2xl sm:text-4xl lg:text-[46px] leading-[1.1] text-[#143928] font-semibold mb-2"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {trainersData.title}
          </h2>

          <p className="text-[13.5px] sm:text-[15px] leading-[1.55] text-[#355041] max-w-[600px]">
            {trainersData.description}
          </p>
        </div>

        <div className="block md:hidden">
          <div className="flex items-center justify-center gap-2.5">
            {trainers.length > 1 && (
              <button
                type="button"
                onClick={handleMobilePrev}
                aria-label="Previous trainer"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}

            <div className="flex-1 max-w-[290px] bg-white rounded-[18px] overflow-hidden border border-[#E5DEC9] shadow-sm">
              <div className="h-44 bg-[#ECE7DF] overflow-hidden">
                <img
                  src={trainers[mobileIndex]?.image}
                  alt={trainers[mobileIndex]?.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-3.5 text-center flex flex-col items-center">
                <h3
                  className="text-lg text-[#143928] font-semibold"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {trainers[mobileIndex]?.name}
                </h3>
                <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#B58542] font-semibold mt-0.5 mb-1.5">
                  {trainers[mobileIndex]?.role}
                </p>
                <p className="text-[12.5px] leading-[1.5] text-[#3D5244] mb-2.5 line-clamp-2">
                  {trainers[mobileIndex]?.desc}
                </p>
                <div className="flex flex-wrap justify-center gap-1">
                  {trainers[mobileIndex]?.tags?.map((tag: string, i: number) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-full bg-[#F3EFE8] text-[#2E4738] text-[10.5px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {trainers.length > 1 && (
              <button
                type="button"
                onClick={handleMobileNext}
                aria-label="Next trainer"
                className="shrink-0 w-9 h-9 rounded-full border border-[#D9D3C7] bg-white text-[#173727] flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          {trainers.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4">
              {trainers.map((_: any, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMobileIndex(idx)}
                  aria-label={`Go to trainer ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    mobileIndex === idx ? 'w-6 bg-[#143928]' : 'w-2 bg-[#C59B51]/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:block">
          <div className="flex items-center gap-4 lg:gap-5">
            {trainers.length > visibleDesktopCount && (
              <button
                type="button"
                onClick={handleDesktopPrev}
                aria-label="Previous trainers"
                className="shrink-0 w-10 h-10 rounded-full border border-[#D9D3C7] bg-white hover:bg-[#143928] text-[#173727] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}

            <div className="flex-1 grid grid-cols-3 gap-5">
              {visibleDesktopTrainers.map((trainer: any) => (
                <div
                  key={trainer.id}
                  className="group bg-white rounded-[18px] overflow-hidden border border-[#E5DEC9]/80 shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="h-48 lg:h-52 bg-[#ECE7DF] overflow-hidden">
                      <img
                        src={trainer.image}
                        alt={trainer.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3
                        className="text-lg lg:text-xl text-[#143928] font-semibold"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {trainer.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#B58542] font-semibold mt-0.5 mb-1.5">
                        {trainer.role}
                      </p>
                      <p className="text-[13px] leading-[1.5] text-[#3D5244] line-clamp-2">
                        {trainer.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-3.5 flex flex-wrap gap-1.5">
                    {trainer.tags?.map((tag: string, i: number) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-full bg-[#F3EFE8] text-[#2E4738] text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {trainers.length > visibleDesktopCount && (
              <button
                type="button"
                onClick={handleDesktopNext}
                aria-label="Next trainers"
                className="shrink-0 w-10 h-10 rounded-full border border-[#D9D3C7] bg-white hover:bg-[#143928] text-[#173727] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          {trainers.length > visibleDesktopCount && (
            <div className="flex items-center justify-center gap-2 mt-5">
              {Array.from({ length: maxDesktopIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setDesktopIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    desktopIndex === idx ? 'w-7 bg-[#143928]' : 'w-2 bg-[#C59B51]/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}