"use client";

import React from "react";
import { Users, FileText, BarChart3, Trophy } from "lucide-react";
import Reveal from "./common/Reveal";
import { site, SectionProps, ClientsPageData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  Users,
  FileText,
  BarChart3,
  Trophy,
};

export default function ClientsSection({ data, className }: SectionProps<ClientsPageData> = {}) {
  const clientsPage = data || site.clientsPage;
  const { heroSection, stats, logoSection } = clientsPage;

  return (
    <>
      {/* ──── Section 1: Brands That Believe In Us + Stats ──── */}
      <section className="relative w-full py-12 md:py-14 lg:py-16 site-pad bg-white overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
            {/* Left: Heading Content */}
            <Reveal className="lg:w-[42%] shrink-0 space-y-4">
              {/* Badge */}
              <div className="flex items-center gap-3">
                <span className="inline-block px-4 py-1.5 bg-[#e8f3ff] text-[#0066ff] rounded-full text-[12px] font-bold tracking-wider uppercase">
                  {heroSection.badge}
                </span>
                <div className="w-10 h-[2px] bg-[#0066ff] rounded-full" />
              </div>

              {/* Heading */}
              <h2 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#0a192f] tracking-tight leading-[1.15]">
                {heroSection.headline.part1}
                <br />
                <span className="text-[#0066ff]">{heroSection.headline.highlight}</span>
              </h2>

              {/* Description */}
              <p className="text-slate-500 text-[15px] leading-relaxed font-medium max-w-md">
                {heroSection.description}
              </p>
            </Reveal>

            {/* Right: Stats Cards */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5 w-full">
              {stats.map((stat, index) => {
                const IconComponent = iconMap[stat.icon] || Users;
                return (
                  <Reveal
                    key={stat.label}
                    delay={index * 0.1}
                    className="group relative bg-white rounded-2xl border border-slate-100 p-6 text-center hover:border-[#0066ff]/20 hover:shadow-[0_10px_40px_-12px_rgba(0,102,255,0.12)] transition-all duration-500"
                  >
                    {/* Icon */}
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-[#e8f3ff] text-[#0066ff] flex items-center justify-center group-hover:bg-[#0066ff] group-hover:text-white transition-all duration-400">
                      <IconComponent className="w-7 h-7 stroke-[2]" />
                    </div>

                    {/* Value */}
                    <h3 className="text-2xl md:text-[28px] font-extrabold text-[#0a192f] tracking-tight mb-1">
                      {stat.value}
                    </h3>

                    {/* Label */}
                    <p className="text-slate-500 text-[13px] font-semibold">
                      {stat.label}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ──── Section 2: Client Logos Grid ──── */}
      <section className="relative w-full py-12 md:py-14 lg:py-16 site-pad bg-[#f8fbff] overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          {/* Header */}
          <Reveal className="mb-12 md:mb-16">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-16">
              {/* Left */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block px-4 py-1.5 bg-[#e8f3ff] text-[#0066ff] rounded-full text-[12px] font-bold tracking-wider uppercase">
                    {logoSection.badge}
                  </span>
                  <div className="w-10 h-[2px] bg-[#0066ff] rounded-full" />
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-[36px] font-black text-[#0a192f] tracking-tight leading-[1.2]">
                  {logoSection.headline.part1}{" "}
                  <span className="text-[#0066ff]">{logoSection.headline.highlight}</span>
                </h2>
              </div>

              {/* Right description */}
              <p className="lg:max-w-sm text-slate-500 text-[15px] leading-relaxed font-medium">
                {logoSection.description}
              </p>
            </div>
          </Reveal>

          {/* Logos Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
            {logoSection.logos.map((logo, index) => (
              <Reveal
                key={logo.name}
                delay={index * 0.03}
                className="group relative bg-white rounded-2xl border border-slate-100 p-5 md:p-6 flex items-center justify-center h-[90px] md:h-[100px] hover:border-[#0066ff]/20 hover:shadow-[0_8px_30px_-10px_rgba(0,102,255,0.1)] transition-all duration-400 cursor-pointer"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="w-[160px] h-[50px] object-contain"
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
