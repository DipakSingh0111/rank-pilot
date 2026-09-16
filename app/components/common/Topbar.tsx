"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import data from "../../../data/data.json";

const GrowthIcon = () => (
  <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 20h18" />
    <path d="M5 20v-6" />
    <path d="M11 20v-10" />
    <path d="M17 20V4" />
    <path d="M21 4l-4 4" />
    <path d="M21 4h-5" />
    <path d="M21 4v5" />
  </svg>
);

const EnvelopeIcon = () => (
  <svg className="w-4 h-4 text-blue-500 fill-current" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-4 h-4 text-blue-500 fill-current" viewBox="0 0 24 24">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export default function TopBar() {
  const { topbar } = data;

  const renderSocialIcon = (platform: string) => {
    switch (platform) {
      case "linkedin": return <LinkedinIcon />;
      case "instagram": return <InstagramIcon />;
      case "facebook": return <FacebookIcon />;
      case "youtube": return <YoutubeIcon />;
      default: return null;
    }
  };

  return (
    <div className="w-full bg-[#f4f9ff] text-slate-700 py-2.5 px-4 pl-14 md:px-12 md:pl-24 lg:px-16 lg:pl-28 xl:px-20 xl:pl-32 border-b-2 border-blue-100/50">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 font-medium">
        {/* Left Side: Tagline */}
        <div className="flex items-center gap-2.5">
          <GrowthIcon />
          <span className="text-[13.5px] text-slate-800">{topbar.tagline}</span>
        </div>

        {/* Right Side: Contact, Socials & CTA */}
        <div className="flex items-center gap-5 flex-wrap justify-center text-[13px] text-slate-800">
          {/* Email & Phone Group */}
          <div className="flex items-center gap-4">
            <a href={`mailto:${topbar.contact.email}`} className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <EnvelopeIcon />
              <span>{topbar.contact.email}</span>
            </a>
            <span className="text-blue-200">|</span>
            <a href={`tel:${topbar.contact.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <PhoneIcon />
              <span>{topbar.contact.phone}</span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-[#0f172a] ml-1">
            {topbar.socials.map((social) => (
              <a key={social.platform} href={social.url} className="hover:text-blue-600 transition-colors" aria-label={social.label}>
                {renderSocialIcon(social.platform)}
              </a>
            ))}
          </div>

          <span className="text-blue-200 ml-1">|</span>

          {/* CTA Link */}
          <Link href={topbar.cta.url} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 transition-colors group font-semibold text-[13.5px]">
            <span>{topbar.cta.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
