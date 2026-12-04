'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/websiteData';

const websiteData = rawData as WebsiteData;

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const contactData = websiteData?.categories?.Yoga?.sections?.Contact?.variants?.YogaContact1;
  const classesItems = websiteData?.categories?.Yoga?.sections?.Classes?.variants?.YogaClasses1?.items;
  const commonData = websiteData?.common;

  if (!contactData) return null;

  const phoneNumber = contactData.studio?.phone || commonData?.phone || '';
  const emailAddress = commonData?.email || '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F3EFE8] py-10 sm:py-14 lg:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51]" />
              <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#2E4738]">
                {contactData.badge}
              </span>
              <div className="w-9 sm:w-12 h-[1.5px] bg-[#C59B51] lg:hidden" />
            </div>

            <h2
              className="text-2xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#143928] font-semibold mb-2.5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {contactData.title}
            </h2>

            <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#355041] mb-5">
              {contactData.description}
            </p>

            <div className="w-full bg-white rounded-[20px] p-4 sm:p-5 border border-[#E5DEC9] shadow-sm space-y-3 text-left">
              <div className="h-36 sm:h-40 rounded-[14px] overflow-hidden bg-[#ECE7DF]">
                <img
                  src={contactData.studio?.image}
                  alt={contactData.studio?.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3
                className="text-base sm:text-lg font-semibold text-[#143928] tracking-wide"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {contactData.studio?.title}
              </h3>

              <div className="space-y-2 text-[13px] sm:text-[13.5px] text-[#355041]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#B58542] shrink-0 mt-0.5" />
                  <span>{contactData.studio?.address || commonData?.address}</span>
                </div>
                {phoneNumber && (
                  <a
                    href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 hover:text-[#B58542] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B58542] shrink-0" />
                    <span>{phoneNumber}</span>
                  </a>
                )}
                {emailAddress && (
                  <a
                    href={`mailto:${emailAddress}`}
                    className="flex items-center gap-2 hover:text-[#B58542] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#B58542] shrink-0" />
                    <span>{emailAddress}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[22px] p-5 sm:p-7 border border-[#E5DEC9] shadow-sm">
            {submitted ? (
              <div className="py-8 text-center flex flex-col items-center">
                <CheckCircle2 className="w-10 h-10 text-[#2A4432] mb-3" />
                <h3
                  className="text-xl sm:text-2xl text-[#143928] font-semibold mb-1.5"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Thank You for Reaching Out
                </h3>
                <p className="text-[13.5px] text-[#3D5244] max-w-md mb-5">
                  We have received your message and our team will connect with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 rounded-full bg-[#2A4432] text-white text-xs sm:text-sm font-medium cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E4738] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD5C7] bg-[#FAF8F5] text-sm text-[#143928] focus:outline-none focus:border-[#2A4432]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E4738] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD5C7] bg-[#FAF8F5] text-sm text-[#143928] focus:outline-none focus:border-[#2A4432]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E4738] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter your phone"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD5C7] bg-[#FAF8F5] text-sm text-[#143928] focus:outline-none focus:border-[#2A4432]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E4738] mb-1.5">
                      Preferred Session
                    </label>
                    <select className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD5C7] bg-[#FAF8F5] text-sm text-[#143928] focus:outline-none focus:border-[#2A4432]">
                      {classesItems?.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#2E4738] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about your yoga goals or preferred schedule..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD5C7] bg-[#FAF8F5] text-sm text-[#143928] focus:outline-none focus:border-[#2A4432]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#2A4432] hover:bg-[#1E3425] text-white pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-sm cursor-pointer group"
                >
                  <span className="text-xs sm:text-sm font-medium tracking-wide">Book Appointment</span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-[#2A4432] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
