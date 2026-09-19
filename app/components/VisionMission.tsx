"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Flag } from "lucide-react";
import { site, SectionProps, VisionMissionData } from "@/data";

export default function VisionMission({ data, className }: SectionProps<VisionMissionData> = {}) {
  const visionMission = data || site.visionMission;

  return (
    <div className="w-full">
      {/* Vision Section */}
      <section className="relative w-full bg-white pt-10 md:pt-16 pb-6 md:pb-10 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left Content (Vision) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full lg:w-1/2 flex flex-col items-start gap-5 md:gap-6"
            >
              <div className="flex flex-col items-start gap-3">
                {/* Pill label with Icon */}
                <div className="flex items-center gap-3 md:gap-4">
                  {/* Icon Circle */}
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#f0f7ff] flex items-center justify-center shrink-0">
                    <Eye className="w-6 h-6 md:w-8 md:h-8 text-[#0066ff] stroke-[2]" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#0066ff] font-bold text-[13px] md:text-[14px] tracking-widest uppercase">
                      {visionMission.vision.subtitle}
                    </span>
                    <div className="w-8 md:w-12 h-[2px] bg-[#dbeafe]" />
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#0a192f] leading-[1.15] tracking-tight">
                  {visionMission.vision.headline.part1}{" "}
                  <span className="text-[#0066ff]">{visionMission.vision.headline.highlight}</span>
                </h2>

                <p className="text-slate-600 text-[16px] md:text-[18px] leading-[1.8] font-normal max-w-[540px]">
                  {visionMission.vision.description}
                </p>

                <Link
                  href={visionMission.vision.button.url}
                  className="mt-2 group inline-flex items-center gap-2 rounded-full bg-[#0066ff] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.45)] transition-all duration-300 hover:bg-blue-700"
                >
                  <span>{visionMission.vision.button.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            {/* Right Image (Vision) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative w-full aspect-[16/9] lg:aspect-[4/3] rounded-[24px] overflow-hidden shadow-2xl">
                <Image
                  src={visionMission.vision.image.src}
                  alt={visionMission.vision.image.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative w-full bg-[#f8fafc] pt-6 md:pt-10 pb-12 md:pb-16 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left Image (Mission) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative w-full aspect-[16/9] lg:aspect-[4/3] rounded-[24px] overflow-hidden shadow-2xl">
                <Image
                  src={visionMission.mission.image.src}
                  alt={visionMission.mission.image.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </motion.div>

            {/* Right Content (Mission) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full lg:w-1/2 flex flex-col items-start gap-5 md:gap-6"
            >
              <div className="flex flex-col items-start gap-3">
                {/* Pill label with Icon */}
                <div className="flex items-center gap-3 md:gap-4">
                  {/* Icon Circle */}
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#eef2ff] flex items-center justify-center shrink-0">
                    <Flag className="w-6 h-6 md:w-8 md:h-8 text-[#4f46e5] stroke-[2]" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#4f46e5] font-bold text-[13px] md:text-[14px] tracking-widest uppercase">
                      {visionMission.mission.subtitle}
                    </span>
                    <div className="w-8 md:w-12 h-[2px] bg-[#c7d2fe]" />
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#0a192f] leading-[1.15] tracking-tight">
                  {visionMission.mission.headline.part1}{" "}
                  <span className="text-[#0066ff]">{visionMission.mission.headline.highlight}</span>
                </h2>

                <p className="text-slate-600 text-[16px] md:text-[18px] leading-[1.8] font-normal max-w-[540px]">
                  {visionMission.mission.description}
                </p>

                <Link
                  href={visionMission.mission.button.url}
                  className="mt-2 group inline-flex items-center gap-2 rounded-full bg-[#0066ff] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.45)] transition-all duration-300 hover:bg-blue-700"
                >
                  <span>{visionMission.mission.button.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
