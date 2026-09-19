"use client";

import React, { useEffect, useRef } from "react";
import { Users, FileText, BarChart3, Trophy } from "lucide-react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import Reveal from "./common/Reveal";
import { site, SectionProps, OurImpactData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  Users,
  FileText,
  BarChart3,
  Trophy,
};

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent =
          Intl.NumberFormat("en-US").format(Math.floor(latest)) + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function ImpactStats({ data, className }: SectionProps<OurImpactData> = {}) {
  const ourImpact = data || site.ourImpact;
  const stats = ourImpact.stats.map((stat) => ({
    ...stat,
    icon: iconMap[stat.icon],
  }));

  return (
    <section className="relative w-full py-12 md:py-16 site-pad overflow-hidden text-white">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src={ourImpact.backgroundImage.src}
          alt={ourImpact.backgroundImage.alt}
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        {/* Dark Blue Overlay for Legibility */}
        <div className="absolute inset-0 bg-[#0a192f]/90" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1500px] mx-auto">
        {/* Top Header Section */}
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:space-y-4">
          {/* Pill Badge */}
          <div className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-[13px] font-semibold tracking-wide">
            {ourImpact.badge}
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl lg:text-[50px] font-black text-white tracking-tight leading-[1.1]">
            {ourImpact.headline.part1}{" "}
            <span className="text-[#3b82f6]">
              {ourImpact.headline.highlight}
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-[#94a3b8] text-[15px] leading-relaxed max-w-2xl mx-auto font-medium pt-2 whitespace-normal">
            {ourImpact.description}
          </p>
        </Reveal>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4 lg:gap-0 items-start pt-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const isLast = index === stats.length - 1;

            return (
              <Reveal
                key={stat.title}
                delay={index * 0.1}
                className={`flex flex-col items-center text-center px-4 xl:px-8 relative ${
                  !isLast ? "lg:border-r lg:border-white/10" : ""
                }`}
              >
                {/* Light Blue Circle Icon */}
                <div className="w-[72px] h-[72px] rounded-full bg-[#dbeafe] text-[#0a192f] flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 stroke-[2]" />
                </div>

                {/* Big Number Stat */}
                <h3 className="text-[28px] md:text-[36px] xl:text-[44px] font-black text-white tracking-tight mb-2 leading-none">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h3>

                {/* Stat Title */}
                <p className="text-[16px] font-bold text-white mb-2.5">
                  {stat.title}
                </p>

                {/* Description */}
                <p className="text-[#94a3b8] text-[14px] leading-relaxed max-w-[240px] font-medium">
                  {stat.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
