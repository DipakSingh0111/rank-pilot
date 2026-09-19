"use client";

import React from "react";
import {
  MessageSquareShare,
  Waypoints,
  Settings,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Reveal from "./common/Reveal";
import { site, SectionProps, HowItWorksData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  MessageSquareShare,
  Waypoints,
  Settings,
  TrendingUp,
};

export default function HowItWorks({ data, className }: SectionProps<HowItWorksData> = {}) {
  const howItWorks = data || site.howItWorks;
  const steps = howItWorks.steps.map((step) => ({
    ...step,
    icon: iconMap[step.icon],
  }));

  return (
    <section id="how-it-works" className="relative w-full bg-[#f8fbff] py-12 md:py-16 site-pad overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        {/* Header Section */}
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:space-y-4">
          {/* Badge */}
          <div className="inline-block px-5 py-2 bg-[#e8f3ff] text-[#0066ff] rounded-full text-[14px] font-bold">
            {howItWorks.badge}
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl lg:text-[50px] xl:text-[54px] font-black text-[#0a192f] tracking-tight leading-[1.1]">
            {howItWorks.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {howItWorks.headline.highlight}
            </span>
          </h2>

          {/* Description */}
          <p className="text-slate-500 text-[16px] leading-relaxed max-w-2xl mx-auto font-medium pt-2 whitespace-normal">
            {howItWorks.description}
          </p>
        </Reveal>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12 xl:gap-16 relative">
          {/* 
            Background Dotted Line connecting the cards (Desktop only) 
          */}
          <div className="hidden lg:block absolute top-[138px] left-[15%] right-[15%] h-[2px] border-b-[2px] border-dotted border-[#a3cfff] z-0" />

          {steps.map((step, index) => {
            const IconComponent = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <Reveal key={step.number} delay={index * 0.1} className="relative flex flex-col z-10">
                {/* Process Card */}
                <div className="w-full bg-white rounded-[24px] p-8 lg:p-9 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-50 flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300">
                  {/* Top Header inside Card (Icon + Number) */}
                  <div className="flex items-center justify-between mb-8 relative z-20">
                    {/* Icon Container */}
                    <div className="w-[60px] h-[60px] rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#0066ff]">
                      <IconComponent className="w-7 h-7 stroke-[2]" />
                    </div>

                    {/* Step Number */}
                    <span className="text-[36px] font-black text-[#d0e4ff]">
                      {step.number}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div>
                    <h3 className="text-[20px] font-extrabold text-[#0a192f] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-500 text-[14.5px] leading-[1.6] font-medium">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Connecting Arrow (Desktop only) */}
                {/* Centered exactly in the gap using left: 100% + half-gap and -translate-x-1/2 */}
                {!isLast && (
                  <div className="hidden lg:flex items-center justify-center absolute left-[calc(100%+12px)] lg:left-[calc(100%+24px)] xl:left-[calc(100%+32px)] top-[138px] -translate-y-1/2 -translate-x-1/2 w-[34px] h-[34px] bg-[#e1efff] rounded-full text-[#0a192f] z-20">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
