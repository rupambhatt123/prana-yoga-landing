'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/websiteData';

const websiteData = rawData as WebsiteData;

export default function Footer() {
  const footerData = websiteData?.categories?.Yoga?.sections?.Footer?.variants?.YogaFooter1;
  const heroDescription = websiteData?.categories?.Yoga?.sections?.Hero?.variants?.YogaHero1?.description;
  const commonData = websiteData?.common;

  if (!footerData) return null;

  const phoneNumber = footerData.phone || commonData?.phone || '';
  const emailAddress = footerData.email || commonData?.email || '';
  const copyrightParts = footerData.copyright?.split('Lestow') || [];

  return (
    <footer className="bg-[#143928] text-white pt-8 sm:pt-10 pb-5">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-white/15">
          <div className="md:col-span-5 flex flex-col items-center text-center md:items-start md:text-left">
            {footerData.logo && (
              <Link href="#home" className="inline-block mb-3">
                <Image
                  src={footerData.logo}
                  alt={commonData?.siteName}
                  width={260}
                  height={96}
                  className="h-16 sm:h-20 md:h-[88px] w-auto object-contain"
                />
              </Link>
            )}
            <p className="text-[13px] sm:text-sm text-white/80 leading-relaxed max-w-sm">
              {heroDescription}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-center text-center md:items-start md:text-left">
            <h4
              className="text-base sm:text-lg font-semibold text-[#C59B51] mb-2.5 sm:mb-3"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-wrap justify-center md:flex-col gap-x-4 gap-y-1.5 sm:space-y-1.5 text-[13px] sm:text-sm text-white/85">
              {footerData.navLinks?.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-[#C59B51] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col items-center text-center md:items-start md:text-left">
            <h4
              className="text-base sm:text-lg font-semibold text-[#C59B51] mb-2.5 sm:mb-3"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Get In Touch
            </h4>
            <ul className="space-y-2 text-[13px] sm:text-sm text-white/85">
              <li className="flex items-start justify-center md:justify-start gap-2">
                <MapPin className="w-4 h-4 text-[#C59B51] shrink-0 mt-0.5" />
                <span>{footerData.location}</span>
              </li>
              {phoneNumber && (
                <li>
                  <a
                    href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                    className="flex items-center justify-center md:justify-start gap-2 hover:text-[#C59B51] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#C59B51] shrink-0" />
                    <span>{phoneNumber}</span>
                  </a>
                </li>
              )}
              {emailAddress && (
                <li>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="flex items-center justify-center md:justify-start gap-2 hover:text-[#C59B51] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C59B51] shrink-0" />
                    <span>{emailAddress}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-4 text-center text-[11.5px] sm:text-xs text-white/70">
          {copyrightParts.length > 1 ? (
            <>
              {copyrightParts[0]}
              <a
                href={footerData.poweredByUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C59B51] hover:underline font-medium"
              >
                Lestow
              </a>
              {copyrightParts[1]}
            </>
          ) : (
            footerData.copyright
          )}
        </div>
      </div>
    </footer>
  );
}