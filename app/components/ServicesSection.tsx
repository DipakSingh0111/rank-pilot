"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart2,
  Megaphone,
  Users,
  Settings,
  Globe,
  PenTool,
} from "lucide-react";
import { motion } from "framer-motion";
import data from "../../data/data.json";

const iconMap: Record<string, React.ElementType> = {
  BarChart2,
  Megaphone,
  Users,
  Settings,
  Globe,
  PenTool,
};

export default function ServicesSection() {
  const { services: servicesData } = data;
  const services = servicesData.items.map(s => ({
    ...s,
    icon: iconMap[s.icon]
  }));

  const [currentIndex, setCurrentIndex] = useState(0);

  // Items visible per screen (4 on desktop, 2 on tablet, 1 on mobile)
  const visibleCards = 4;
  const maxIndex = Math.max(0, services.length - visibleCards);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section className="relative w-full bg-[#f8fbff] py-16 md:py-24 px-4 pl-14 md:px-12 md:pl-24 lg:px-16 lg:pl-28 xl:px-20 xl:pl-32 overflow-hidden">
      
      {/* Top Right Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#f8fbff] rotate-45 translate-x-1/3 -translate-y-1/3 z-0 pointer-events-none" />

      {/* Bottom Half Blue Background */}
      <div className="absolute bottom-0 left-0 w-full h-[45%] md:h-[55%] bg-[#e3f0fe] z-0" />

      {/* Background Dot Pattern Accent (Bottom Left) */}
      <div className="absolute bottom-6 left-6 xl:left-12 hidden md:grid grid-cols-4 gap-2.5 opacity-60 pointer-events-none z-0">
        {[...Array(24)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-[1400px] mx-auto relative z-10"
      >
        
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12 mb-16 relative z-10">
          
          {/* Left Title */}
          <div className="shrink-0 flex flex-col items-start gap-4">
            <div className="inline-block px-4 py-1.5 bg-[#f0f7ff] text-[#0066ff] rounded-full text-[13px] font-bold">
              {servicesData.badge}
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black text-[#0a192f] leading-[1.05] tracking-tight">
              {servicesData.headline.part1} <br />
              <span className="relative text-[#0066ff] inline-block mt-0.5">
                {servicesData.headline.highlight}
                {/* Underline Curve */}
                <svg
                  className="absolute -bottom-3 left-0 w-[90%] h-3 text-[#0066ff]"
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

          {/* Middle Subtitle */}
          <p className="text-slate-500 text-[15px] leading-relaxed max-w-[420px] font-medium lg:mx-auto">
            {servicesData.description}
          </p>

          {/* Right Navigation Arrows */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous Slide"
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentIndex === 0
                  ? "bg-[#f1f5f9] text-slate-400 cursor-not-allowed"
                  : "bg-[#f0f7ff] hover:bg-[#e0efff] text-[#0f172a] shadow-sm"
              }`}
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next Slide"
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentIndex >= maxIndex
                  ? "bg-blue-300 text-white cursor-not-allowed"
                  : "bg-[#0066ff] hover:bg-blue-700 text-white shadow-[0_8px_16px_-6px_rgba(0,102,255,0.4)] hover:-translate-y-0.5"
              }`}
            >
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Slider Carousel Window */}
        <div className="overflow-hidden pt-4 pb-12 -mx-4 px-4">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] gap-6"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
            }}
          >
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0"
                >
                  <div className="bg-white rounded-[32px] p-8 lg:p-9 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_50px_-12px_rgba(0,102,255,0.15)] transition-all duration-300 flex flex-col h-full group hover:-translate-y-2 border border-slate-50">
                    
                    {/* Top Content */}
                    <div className="flex-grow">
                      {/* Service Icon Container */}
                      <div className="w-[64px] h-[64px] rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#0066ff] mb-8 group-hover:bg-[#0066ff] group-hover:text-white transition-colors duration-300">
                        <IconComponent className="w-7 h-7 stroke-[2.2]" />
                      </div>

                      {/* Title */}
                      <h3 className="text-[20px] font-extrabold text-[#0a192f] mb-4 leading-snug">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-500 text-[14px] leading-[1.7] mb-8 font-medium">
                        {service.description}
                      </p>
                    </div>

                    {/* Bottom Link */}
                    <div className="mt-auto">
                      <Link
                        href={service.link}
                        className="inline-flex items-center gap-2 text-[#0066ff] font-bold text-[15px] hover:text-blue-800 transition-colors group/link"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover/link:translate-x-1" />
                      </Link>
                      {/* Short subtle line below the link as per design */}
                      <div className="w-16 h-0.5 bg-blue-100 mt-5 rounded-full" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
