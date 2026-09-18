"use client";

import React from "react";
import Link from "next/link";
import {
  Users,
  Lightbulb,
  BarChart2,
  Clock,
  ShieldCheck,
  Handshake,
  ArrowRight,
  BarChart3,
} from "lucide-react";
import Reveal from "./common/Reveal";
import { site, SectionProps, WhyChooseUsData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  Users,
  Lightbulb,
  BarChart2,
  Clock,
  ShieldCheck,
  Handshake,
  BarChart3,
};

export default function WhyChooseUs({ data, className }: SectionProps<WhyChooseUsData> = {}) {
  const whyChooseUs = data || site.whyChooseUs;
  const features = whyChooseUs.features.map((feature) => ({
    ...feature,
    icon: iconMap[feature.icon],
  }));

  const FloatingBadgeIcon = iconMap[whyChooseUs.floatingBadge.icon];

  return (
    <section className="relative w-full bg-white pt-16 md:pt-24 pb-12 md:pb-16 site-pad overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12">
          {/* Left Column: Heading, CTA & Image Box */}
          <Reveal direction="left" className="lg:col-span-4 xl:col-span-4 flex flex-col h-full">
            {/* Top Content (Text & Button) */}
            <div className="space-y-6">
              {/* Pill Badge */}
              <div className="inline-block px-4 py-1.5 bg-[#e8f3ff] text-[#0066ff] rounded-full text-[13px] font-bold">
                {whyChooseUs.badge}
              </div>

              {/* Main Title */}
              <h2 className="text-4xl md:text-5xl lg:text-[46px] font-black text-[#0a192f] leading-[1.1] tracking-tight">
                {whyChooseUs.headline.part1} <br />
                <span className="text-[#0066ff]">
                  {whyChooseUs.headline.highlight}
                </span>
              </h2>

              {/* Description */}
              <p className="text-slate-500 text-[15px] leading-relaxed font-medium max-w-sm pt-2">
                {whyChooseUs.description}
              </p>

              {/* CTA Button */}
              <div className="pt-2">
                <Link
                  href={whyChooseUs.cta.url}
                  className="inline-flex items-center gap-2.5 bg-[#0066ff] hover:bg-blue-700 text-white font-semibold text-[14px] px-7 py-3.5 rounded-full shadow-[0_8px_16px_-6px_rgba(0,102,255,0.4)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>{whyChooseUs.cta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Bottom Image Card Container (pushed to bottom) */}
            <div className="relative mt-auto pt-10">
              <div className="relative rounded-[24px] overflow-hidden aspect-[16/10] shadow-sm border border-slate-100 bg-slate-100">
                <img
                  src={whyChooseUs.image.src}
                  alt={whyChooseUs.image.alt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              {/* Floating Bottom Left Badge */}
              <div className="absolute -bottom-4 -left-3 bg-white rounded-2xl p-4 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-50 flex items-center gap-3 z-10">
                <div className="p-2 text-[#0066ff]">
                  {FloatingBadgeIcon && (
                    <FloatingBadgeIcon className="w-6 h-6 stroke-[3]" />
                  )}
                </div>
                <div>
                  <p className="text-[13px] font-extrabold text-[#0a192f] leading-[1.2]">
                    {whyChooseUs.floatingBadge.text.line1}
                  </p>
                  <p className="text-[13px] font-extrabold text-[#0a192f] leading-[1.2]">
                    {whyChooseUs.floatingBadge.text.line2}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: 6 Features Grid (3 Columns x 2 Rows) */}
          <div className="lg:col-span-8 xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-2">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;

              return (
                <Reveal
                  key={feature.title}
                  delay={index * 0.08}
                  className="bg-white rounded-[24px] p-6 xl:p-8 border border-slate-100 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-start"
                >
                  {/* Icon Circle */}
                  <div className="w-[52px] h-[52px] rounded-full bg-[#f0f7ff] text-[#0066ff] flex items-center justify-center mb-5">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    )}
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-[17px] font-extrabold text-[#0a192f] mb-2.5">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-slate-500 text-[14px] leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
