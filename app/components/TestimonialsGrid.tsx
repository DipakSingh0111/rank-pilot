"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { site, SectionProps, TestimonialsPageData } from "@/data";

export default function TestimonialsGrid({ data, className }: SectionProps<TestimonialsPageData> = {}) {
  const testimonialsPage =
    data || site.testimonialsPage;

  return (
    <section className="relative w-full bg-[#f8fafc] py-10 md:py-16 site-pad overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 md:mb-12"
        >
          {/* Pill label */}
          <div className="mb-4">
            <span className="inline-block bg-[#eef2ff] px-4 py-1.5 rounded-full text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
              {testimonialsPage.subtitle}
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a192f] leading-[1.2] tracking-tight mb-6">
            {testimonialsPage.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {testimonialsPage.headline.highlight}
            </span>
          </h2>

          <p className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium">
            {testimonialsPage.description}
          </p>
        </motion.div>

        {/* Grid Container */}
        <div className="flex md:grid overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide md:overflow-visible gap-6 md:grid-cols-2 lg:grid-cols-3 pb-8 md:pb-0 px-4 md:px-0 -mx-4 md:mx-0">
          {testimonialsPage.items.map((testimonial: any, index: number) => {
            return (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
                className="snap-center shrink-0 w-[85vw] md:w-auto group relative rounded-[20px] p-8 lg:p-10 flex flex-col h-full overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(10,25,47,0.4)] border border-slate-100 hover:border-[#0a192f] bg-white hover:bg-[#0a192f] text-[#0a192f] hover:text-white hover:-translate-y-2 transition-all duration-300"
              >
                {/* Large Background Quote Icon */}
                <div className="absolute -bottom-4 -right-4 z-0 opacity-10">
                  <Quote className="w-32 h-32 rotate-180 text-[#0066ff] group-hover:text-white transition-colors duration-300" />
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-6 h-6 fill-[#facc15] text-[#facc15]"
                      />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <p className="text-[15px] leading-relaxed mb-10 flex-grow font-medium text-slate-600 group-hover:text-slate-200 transition-colors duration-300">
                    &quot;{testimonial.quote}&quot;
                  </p>

                  {/* Author Details */}
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-slate-100/20">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-[#0a192f] group-hover:text-white transition-colors duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-[13px] font-medium mt-0.5 text-[#0066ff] group-hover:text-blue-200 transition-colors duration-300">
                        {testimonial.designation}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
