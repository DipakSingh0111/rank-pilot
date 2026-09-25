"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  BarChart,
  Users,
  Target,
  Star,
  Trophy,
  TrendingUp,
  Clock,
  Search,
  GitMerge,
  Settings,
  ArrowRight,
} from "lucide-react";
import { notFound } from "next/navigation";
import { site, SectionProps, ServiceDetailsData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  BarChart,
  Users,
  Target,
  Star,
  Trophy,
  TrendingUp,
  Clock,
  Search,
  GitMerge,
  Settings,
};

interface ServiceDetailsProps {
  slug: string;
}

export default function ServiceDetails({
  slug,
  data,
}: ServiceDetailsProps & SectionProps<ServiceDetailsData>) {
  const allServices = data || site.serviceDetails;
  const service = (allServices as any)[slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="w-full">
      {/* Overview */}
      <section className="relative w-full overflow-hidden bg-white py-6 site-pad md:py-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 lg:col-span-5 xl:col-span-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-bold uppercase tracking-widest text-[#0066ff]">
                  {service.overview.subtitle}
                </span>
                <div className="h-[2px] w-10 bg-[#dbeafe]" />
              </div>

              <h2 className="text-3xl font-black leading-[1.2] tracking-tight text-[#0a192f] md:text-4xl lg:text-[40px]">
                {service.overview.headline.part1}{" "}
                <span className="text-[#0066ff]">
                  {service.overview.headline.highlight}
                </span>
              </h2>

              <div className="space-y-3.5 pt-1">
                {service.overview.paragraphs.map((p: string, i: number) => (
                  <p
                    key={i}
                    className="text-[15px] font-medium leading-[1.7] text-slate-500 md:text-[16px]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Right image + stats */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              className="relative lg:col-span-7 xl:col-span-7"
            >
              <div className="relative w-full md:pr-[140px] lg:pr-[160px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] shadow-xl md:rounded-[24px]">
                  <Image
                    src={service.overview.image.src}
                    alt={service.overview.image.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-y-0 right-0 z-10 w-[40%] bg-gradient-to-l from-white/85 to-transparent" />
                </div>

                {/* Floating stats */}
                <div className="mt-4 flex flex-wrap justify-center gap-3 md:absolute md:right-0 md:top-1/2 md:mt-0 md:w-[200px] md:-translate-y-1/2 md:flex-col md:justify-start lg:w-[220px]">
                  {service.overview.stats.map((stat: any, index: number) => {
                    const StatIcon = iconMap[stat.icon] || BarChart;
                    return (
                      <div
                        key={index}
                        className="flex w-[calc(50%-6px)] items-center gap-3 rounded-[14px] border border-slate-100 bg-white px-3 py-3 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.14)] md:w-full md:gap-3.5 md:px-4 md:py-3.5"
                      >
                        <StatIcon className="h-5 w-5 shrink-0 text-[#0052ff] stroke-[2.5] md:h-6 md:w-6" />
                        <p className="text-[12px] font-extrabold leading-snug text-[#0a192f] md:text-[13px]">
                          {stat.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="relative w-full overflow-hidden bg-[#f8fafc] py-6 site-pad md:py-8">
        <div className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 max-w-3xl md:mb-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[13px] font-bold uppercase tracking-widest text-[#0066ff]">
                {service.benefits.subtitle}
              </span>
              <div className="h-[2px] w-10 bg-[#dbeafe]" />
            </div>
            <h2 className="text-2xl font-black leading-[1.2] tracking-tight text-[#0a192f] md:text-3xl lg:text-[36px]">
              {service.benefits.headline.part1}{" "}
              <span className="text-[#0066ff]">
                {service.benefits.headline.highlight}
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {service.benefits.items.map((item: any, index: number) => {
              const IconComp = iconMap[item.icon] || Trophy;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.08,
                  }}
                  className="flex flex-col items-center rounded-2xl bg-white px-5 py-7 text-center shadow-[0_10px_28px_-16px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-1 md:px-6 md:py-8"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f0f7ff]">
                    <IconComp className="h-7 w-7 text-[#0066ff] stroke-[2]" />
                  </div>
                  <h3 className="mb-2.5 text-[17px] font-extrabold leading-snug text-[#0a192f]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] font-medium leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative w-full overflow-hidden bg-white py-6 site-pad md:py-8">
        <div className="mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 max-w-3xl md:mb-6"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[13px] font-bold uppercase tracking-widest text-[#0066ff]">
                {service.process.subtitle}
              </span>
              <div className="h-[2px] w-10 bg-[#dbeafe]" />
            </div>
            <h2 className="text-2xl font-black leading-[1.2] tracking-tight text-[#0a192f] md:text-3xl lg:text-[36px]">
              {service.process.headline.part1}{" "}
              <span className="text-[#0066ff]">
                {service.process.headline.highlight}
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {service.process.steps.map((step: any, index: number) => {
              const ProcessIcon = iconMap[step.icon] || Settings;
              const isLast = index === service.process.steps.length - 1;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.1,
                  }}
                  className="group relative flex flex-col items-center text-center"
                >
                  {!isLast && (
                    <div className="pointer-events-none absolute top-10 right-0 z-0 hidden translate-x-1/2 items-center justify-center lg:flex">
                      <ArrowRight className="h-6 w-6 text-[#93c5fd] stroke-[1.5]" />
                    </div>
                  )}

                  <div className="relative z-10 mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f0f7ff] transition-colors duration-300 group-hover:bg-[#0066ff]">
                    <div className="absolute -top-1 -left-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#e0efff] text-[12px] font-extrabold text-[#0066ff]">
                      {step.id}
                    </div>
                    <ProcessIcon className="h-9 w-9 text-[#0066ff] stroke-[2] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="mb-2 text-[17px] font-extrabold text-[#0a192f]">
                    {step.title}
                  </h3>
                  <p className="max-w-[260px] text-[14px] font-medium leading-relaxed text-slate-500">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
