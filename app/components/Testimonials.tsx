"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./common/Reveal";
import { site, SectionProps, TestimonialsData } from "@/data";

export default function Testimonials({
  data,
  className,
}: SectionProps<TestimonialsData> = {}) {
  const testimonials = data || site.testimonials;
  const list = testimonials.list;

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#f8fbff] pt-12 pb-16 site-pad md:pt-16 md:pb-24 ${className || ""}`}
    >
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:space-y-4">
          <div className="inline-block rounded-full bg-[#e8f3ff] px-4 py-1.5 text-[13px] font-bold text-[#0066ff]">
            {testimonials.badge}
          </div>

          <h2 className="text-4xl font-black leading-[1.1] tracking-tight text-[#0a192f] md:text-5xl lg:text-[46px]">
            {testimonials.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {testimonials.headline.highlight}
            </span>
          </h2>

          <p className="pt-2 text-[15px] font-medium leading-relaxed text-slate-500">
            {testimonials.description}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: index * 0.08,
              }}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-slate-100 bg-white p-7 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0a192f] hover:bg-[#0a192f] hover:shadow-[0_20px_40px_-15px_rgba(10,25,47,0.35)] xl:p-8"
            >
              <div className="absolute -bottom-4 -right-4 z-0 opacity-10">
                <Quote className="h-28 w-28 rotate-180 text-[#0066ff] transition-colors duration-300 group-hover:text-white" />
              </div>

              <div className="relative z-10">
                <div className="mb-5 flex items-center gap-1.5">
                  {[...Array(item.stars)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-5 w-5 fill-[#fbbf24] text-[#fbbf24]"
                    />
                  ))}
                </div>

                <p className="mb-8 text-[14px] font-medium leading-[1.7] text-[#475569] transition-colors duration-300 group-hover:text-slate-300 xl:text-[15px]">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              <div className="relative z-10 mt-auto flex items-center gap-3.5 pt-2">
                <div className="h-[48px] w-[48px] shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[15px] font-extrabold leading-tight text-[#0a192f] transition-colors duration-300 group-hover:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-[12px] font-medium text-[#64748b] transition-colors duration-300 group-hover:text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
