"use client";

import React from "react";
import Link from "next/link";
import {
  Lightbulb,
  TrendingUp,
  Users,
  ShieldCheck,
  ArrowRight,
  BarChart2,
} from "lucide-react";
import data from "../../data/data.json";

const iconMap: Record<string, React.ElementType> = {
  Lightbulb,
  TrendingUp,
  Users,
  ShieldCheck,
  BarChart2,
};

export default function AboutSection() {
  const { aboutUs } = data;
  const features = aboutUs.features.map((f) => ({
    ...f,
    icon: iconMap[f.icon],
  }));

  return (
    <section className="relative w-full bg-white pt-16 md:pt-24 pb-8 md:pb-12 px-8 pl-14 md:px-12 md:pl-24 lg:px-16 lg:pl-28 xl:px-20 xl:pl-32 overflow-hidden">
      {/* Background Decorative Elements */}
      {/* Right side light blue abstract arrow/shape */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#f0f7ff] opacity-60 rounded-full blur-[100px] pointer-events-none" />

      {/* Left side soft light blue blob behind images */}
      <div className="absolute top-10 left-0 w-[500px] h-[500px] bg-[#f0f7ff] rounded-[80px] -rotate-12 -z-10" />

      {/* Dot Pattern on the far left */}
      <div className="absolute top-40 left-6 hidden xl:grid grid-cols-2 gap-3 opacity-60 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-stretch">
        {/* Left Column: Image Gallery Grid */}
        <div className="lg:col-span-6 xl:col-span-6 relative z-10 h-full flex flex-col justify-center">
          {/* Background Shape */}
          <div className="absolute top-4 -bottom-8 -left-6 md:-left-12 w-[85%] bg-[#f0f7ff] rounded-[40px] -z-10" />

          {/* Dot Pattern */}
          <div className="absolute top-16 -left-2 md:-left-6 grid grid-cols-3 gap-3 z-0">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-blue-500/60"
              />
            ))}
          </div>

          <div className="grid grid-cols-12 gap-4 xl:gap-5 relative z-10 h-full">
            {/* Left Big Image Box */}
            <div className="col-span-7 relative rounded-[24px] overflow-hidden bg-slate-100 shadow-md h-full min-h-[420px] group">
              <img
                src={aboutUs.images[0].src}
                alt={aboutUs.images[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              {/* Fallback state if image doesn't load */}
              <div className="absolute inset-0 flex items-center justify-center -z-10 bg-slate-200 text-slate-400 text-sm font-medium">
                {aboutUs.images[0].fallback}
              </div>
            </div>

            {/* Right Stack (2 Smaller Image Boxes) */}
            <div className="col-span-5 flex flex-col gap-4 xl:gap-5 h-full">
              {/* Top Right Image Box */}
              <div className="relative rounded-[24px] overflow-hidden bg-slate-100 h-1/2 shadow-md group">
                <img
                  src={aboutUs.images[1].src}
                  alt={aboutUs.images[1].alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center -z-10 bg-slate-200 text-slate-400 text-sm font-medium">
                  {aboutUs.images[1].fallback}
                </div>
              </div>

              {/* Bottom Right Image Box */}
              <div className="relative rounded-[24px] overflow-hidden bg-slate-100 h-1/2 shadow-md group">
                <img
                  src={aboutUs.images[2].src}
                  alt={aboutUs.images[2].alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center -z-10 bg-slate-200 text-slate-400 text-sm font-medium">
                  {aboutUs.images[2].fallback}
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badge (5+ Years Experience) */}
          <div className="absolute -bottom-6 -left-2 xl:-left-8 bg-white rounded-2xl p-5 xl:p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.1)] border border-slate-50 flex items-center gap-4 z-20">
            <div className="flex gap-[3px] items-end text-[#0066ff]">
              <div className="w-2 h-3.5 bg-[#0066ff] rounded-t-sm" />
              <div className="w-2 h-6 bg-[#0066ff] rounded-t-sm" />
              <div className="w-2 h-8 bg-[#0066ff] rounded-t-sm" />
            </div>
            <div>
              <div className="text-[28px] font-black text-[#0f172a] leading-none mb-1.5 tracking-tight">
                {aboutUs.experienceBadge.value}
              </div>
              <p className="text-[12px] font-semibold text-slate-500 leading-tight">
                {aboutUs.experienceBadge.text.split("\n").map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i !==
                      aboutUs.experienceBadge.text.split("\n").length - 1 && (
                      <br />
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: About Content */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between pt-10 lg:pt-0 py-2">
          <div className="space-y-4">
            {/* Badge Tag */}
            <div className="inline-block px-4 py-1.5 bg-[#f0f7ff] text-blue-600 rounded-full text-[13px] font-bold">
              {aboutUs.badge}
            </div>

            {/* Headline */}
            <h2 className="text-3xl md:text-4xl lg:text-4xl xl:text-[44px] font-black text-[#0a192f] leading-[1.1] tracking-tight">
              {aboutUs.headline.part1} <br />
              <span className="relative text-[#0066ff] inline-block">
                {aboutUs.headline.highlight}
                {/* Blue underline accent */}
                <svg
                  className="absolute -bottom-2 xl:-bottom-3 left-0 w-full h-3 text-[#0066ff]"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.5 8.5C50 2.5 150 2.5 197.5 8.5"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          {/* Paragraph */}
          <p className="text-slate-500 text-sm md:text-[15px] leading-relaxed max-w-[90%] font-medium mt-6 md:mt-8">
            {aboutUs.description}
          </p>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#f0f7ff] text-[#0066ff] flex items-center justify-center shrink-0">
                    {IconComponent && (
                      <IconComponent className="w-5 h-5 stroke-[2.5]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-extrabold text-[#0a192f] mb-1">
                      {feature.label}
                    </h4>
                    <p className="text-[13px] text-slate-500 leading-snug">
                      {feature.description.split("\n").map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i !== feature.description.split("\n").length - 1 && (
                            <br />
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="pt-6">
            <Link
              href={aboutUs.cta.url}
              className="inline-flex items-center justify-center gap-2 bg-[#0088ff] hover:bg-[#0070df] text-white font-semibold text-[15px] px-8 py-3.5 rounded-full shadow-[0_8px_20px_-6px_rgba(0,136,255,0.5)] transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <span>{aboutUs.cta.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
