"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./common/Reveal";
import { site, SectionProps, TestimonialsData } from "@/data";

export default function Testimonials({ data, className }: SectionProps<TestimonialsData> = {}) {
  const testimonials = data || site.testimonials;
  const list = testimonials.list;

  // items array holds the indices of the testimonials to display in order: [left, center, right]
  const [items, setItems] = useState([0, 1, 2]);
  const [isPaused, setIsPaused] = useState(false);

  // The center item is always at index 1 of the `items` array
  const activeIndex = items[1];

  const handlePrev = useCallback(() => {
    setItems((prev) => [prev[2], prev[0], prev[1]]);
  }, []);

  const handleNext = useCallback(() => {
    setItems((prev) => [prev[1], prev[2], prev[0]]);
  }, []);

  const goToSlide = (idx: number) => {
    setItems([(idx + 2) % list.length, idx, (idx + 1) % list.length]);
  };

  // Auto-slide every 4 seconds, pause on hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, handleNext]);

  return (
    <section className="relative w-full bg-[#f8fbff] pt-12 md:pt-16 pb-16 md:pb-24 site-pad overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        {/* Header Section */}
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:space-y-4">
          {/* Pill Badge */}
          <div className="inline-block px-4 py-1.5 bg-[#e8f3ff] text-[#0066ff] rounded-full text-[13px] font-bold">
            {testimonials.badge}
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-[46px] font-black text-[#0a192f] tracking-tight leading-[1.1]">
            {testimonials.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {testimonials.headline.highlight}
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-slate-500 text-[15px] leading-relaxed font-medium pt-2">
            {testimonials.description}
          </p>
        </Reveal>

        {/* Testimonial Cards Grid */}
        <div
          className="flex overflow-hidden gap-4 md:gap-6 items-stretch justify-center relative z-10 pb-8 md:pb-0 px-4 md:px-0 -mx-4 md:mx-0"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {items.map((itemIndex, i) => {
            const item = list[itemIndex];
            const isFeatured = i === 1; // Center item

            return (
              <motion.div
                layout
                key={item.id}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={() => goToSlide(itemIndex)}
                className={`shrink-0 w-[85vw] md:w-[320px] lg:w-[380px] xl:w-[420px] cursor-pointer rounded-[20px] p-8 xl:p-10 flex flex-col justify-between transition-colors duration-500 relative ${
                  isFeatured
                    ? "bg-[#0a192f] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.2)] z-20"
                    : "bg-white border border-slate-100 shadow-[0_5px_15px_-5px_rgba(0,0,0,0.02)] hover:shadow-md opacity-50 md:opacity-100"
                }`}
                style={{
                  scale: isFeatured ? 1.03 : 1, // handled by framer-motion layout indirectly, but we can set it as static style for transitions
                }}
              >
                {/* Top Section: Stars & Quote */}
                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-1.5 mb-6">
                    {[...Array(item.stars)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-6 h-6 fill-[#fbbf24] text-[#fbbf24]"
                      />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <p
                    className={`text-[15px] leading-[1.7] font-medium mb-10 transition-colors duration-500 ${
                      isFeatured ? "text-slate-300" : "text-[#475569]"
                    }`}
                  >
                    "{item.quote}"
                  </p>
                </div>

                {/* Bottom Section: Author & Quote Icon */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4">
                    {/* User Avatar */}
                    <div className="w-[50px] h-[50px] rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* User Info */}
                    <div>
                      <h3
                        className={`text-[16px] font-extrabold leading-tight mb-1 transition-colors duration-500 ${
                          isFeatured ? "text-white" : "text-[#0a192f]"
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`text-[13px] font-medium transition-colors duration-500 ${
                          isFeatured ? "text-[#94a3b8]" : "text-[#64748b]"
                        }`}
                      >
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Big Quote Icon */}
                  <Quote
                    className={`w-10 h-10 rotate-180 transition-colors duration-500 ${
                      isFeatured
                        ? "text-[#1e293b] fill-[#1e293b]"
                        : "text-[#f1f5f9] fill-[#f1f5f9]"
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Controls (Arrows + Dots) */}
        <div className="flex items-center justify-between mt-4">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="w-[48px] h-[48px] rounded-full bg-[#e8f3ff] text-[#0a192f] flex items-center justify-center hover:bg-[#dbeafe] transition-colors"
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="w-6 h-6 stroke-[2]" />
          </button>

          {/* Pagination Dots */}
          <div className="flex items-center gap-3">
            {list.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-4 h-4 bg-[#0066ff]"
                    : "w-2.5 h-2.5 bg-[#cbd5e1] hover:bg-[#94a3b8]"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="w-[48px] h-[48px] rounded-full bg-[#e8f3ff] text-[#0a192f] flex items-center justify-center hover:bg-[#dbeafe] transition-colors"
            aria-label="Next Testimonial"
          >
            <ArrowRight className="w-6 h-6 stroke-[2]" />
          </button>
        </div>
      </div>
    </section>
  );
}
