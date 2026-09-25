"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Flag } from "lucide-react";
import { site, SectionProps, VisionMissionData } from "@/data";

export default function VisionMission({ data, className }: SectionProps<VisionMissionData> = {}) {
  const visionMission = data || site.visionMission;
  const visionExtra =
    (visionMission.vision as { descriptionExtra?: string[] }).descriptionExtra || [];
  const missionExtra =
    (visionMission.mission as { descriptionExtra?: string[] }).descriptionExtra || [];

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
              className="flex w-full flex-col items-start gap-5 md:gap-6 lg:w-1/2"
            >
              <div className="flex w-full max-w-[560px] flex-col items-start gap-4 md:gap-5">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f0f7ff] md:h-16 md:w-16">
                    <Eye className="h-7 w-7 text-[#0066ff] stroke-[2] md:h-8 md:w-8" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-bold uppercase tracking-widest text-[#0066ff] md:text-[14px]">
                      {visionMission.vision.subtitle}
                    </span>
                    <div className="h-[2px] w-8 bg-[#dbeafe] md:w-12" />
                  </div>
                </div>

                <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0a192f] md:text-4xl lg:text-[44px]">
                  {visionMission.vision.headline.part1}{" "}
                  <span className="text-[#0066ff]">
                    {visionMission.vision.headline.highlight}
                  </span>
                </h2>

                <div className="space-y-4">
                  <p className="text-[16px] font-normal leading-[1.8] text-slate-600 md:text-[17px]">
                    {visionMission.vision.description}
                  </p>
                  {visionExtra.map((para) => (
                    <p
                      key={para.slice(0, 32)}
                      className="text-[16px] font-normal leading-[1.8] text-slate-600 md:text-[17px]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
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
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] shadow-2xl lg:aspect-[4/3]">
                <Image
                  src={visionMission.vision.image.src}
                  alt={visionMission.vision.image.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative w-full bg-[#f8fafc] pt-6 md:pt-10 pb-12 md:pb-16 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16">
            {/* Left Image (Mission) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] shadow-2xl lg:aspect-[4/3]">
                <Image
                  src={visionMission.mission.image.src}
                  alt={visionMission.mission.image.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Right Content (Mission) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex w-full flex-col items-start gap-5 md:gap-6 lg:w-1/2"
            >
              <div className="flex w-full max-w-[560px] flex-col items-start gap-4 md:gap-5">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eef2ff] md:h-16 md:w-16">
                    <Flag className="h-7 w-7 text-[#4f46e5] stroke-[2] md:h-8 md:w-8" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-bold uppercase tracking-widest text-[#4f46e5] md:text-[14px]">
                      {visionMission.mission.subtitle}
                    </span>
                    <div className="h-[2px] w-8 bg-[#c7d2fe] md:w-12" />
                  </div>
                </div>

                <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0a192f] md:text-4xl lg:text-[44px]">
                  {visionMission.mission.headline.part1}{" "}
                  <span className="text-[#0066ff]">
                    {visionMission.mission.headline.highlight}
                  </span>
                </h2>

                <div className="space-y-4">
                  <p className="text-[16px] font-normal leading-[1.8] text-slate-600 md:text-[17px]">
                    {visionMission.mission.description}
                  </p>
                  {missionExtra.map((para) => (
                    <p
                      key={para.slice(0, 32)}
                      className="text-[16px] font-normal leading-[1.8] text-slate-600 md:text-[17px]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
