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
  ArrowRight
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
  Settings
};

interface ServiceDetailsProps {
  slug: string;
}

export default function ServiceDetails({ slug , data, className }: ServiceDetailsProps & SectionProps<ServiceDetailsData>) {
  // Try to find the service by slug in our data
  // Using 'seo' as the primary example since it's fully populated
  const allServices = data || site.serviceDetails;
  const service = (allServices as any)[slug];

  if (!service) {
    // If not found, you could return notFound() or render a generic fallback
    notFound();
  }

  return (
    <div className="w-full">
      {/* 1. Overview Section */}
      <section className="relative w-full bg-white py-10 md:py-16 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full lg:w-1/2 flex flex-col items-start gap-5"
            >
              <div className="flex items-center gap-3">
                <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
                  {service.overview.subtitle}
                </span>
                <div className="w-12 h-[2px] bg-[#dbeafe]" />
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-[42px] font-black text-[#0a192f] leading-[1.2] tracking-tight">
                {service.overview.headline.part1}{" "}
                <span className="text-[#0066ff]">{service.overview.headline.highlight}</span>
              </h2>

              <div className="space-y-4 mt-2">
                {service.overview.paragraphs.map((p: string, i: number) => (
                  <p key={i} className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Right Image with Floating Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden shadow-xl">
                <Image
                  src={service.overview.image.src}
                  alt={service.overview.image.alt}
                  fill
                  className="object-cover"
                />
                {/* Right side gradient overlay */}
                <div className="absolute inset-y-0 right-0 w-[45%] bg-gradient-to-l from-white/90 to-transparent z-10" />
              </div>

              {/* Floating Stats - Individual Cards */}
              <div className="mt-6 md:mt-0 flex flex-wrap md:flex-col gap-3 w-full md:w-[230px] md:absolute md:top-1/2 md:-translate-y-1/2 md:right-0 lg:-right-4 z-20 justify-center">
                {service.overview.stats.map((stat: any, index: number) => {
                  const StatIcon = iconMap[stat.icon] || BarChart;
                  return (
                    <div key={index} className="flex items-center gap-3 md:gap-4 bg-white px-3 py-3 md:px-5 md:py-4 rounded-[14px] shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15)] border border-slate-100 w-[calc(50%-6px)] md:w-full">
                      <div className="shrink-0">
                        <StatIcon className="w-6 h-6 md:w-6 md:h-6 text-[#0052ff] stroke-[2.5]" />
                      </div>
                      <p className="text-[12px] md:text-[13px] font-extrabold text-[#0a192f] leading-snug">
                        {stat.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Key Benefits Section */}
      <section className="relative w-full bg-[#f8fafc] py-10 md:py-16 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-start max-w-3xl mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
                {service.benefits.subtitle}
              </span>
              <div className="w-12 h-[2px] bg-[#dbeafe]" />
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#0a192f] leading-[1.2] tracking-tight">
              {service.benefits.headline.part1}{" "}
              <span className="text-[#0066ff]">{service.benefits.headline.highlight}</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.benefits.items.map((item: any, index: number) => {
              const IconComp = iconMap[item.icon] || Trophy;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2, margin: "-60px" }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-transform"
                >
                  <div className="w-16 h-16 rounded-full bg-[#f0f7ff] flex items-center justify-center mb-6">
                    <IconComp className="w-8 h-8 text-[#0066ff] stroke-[2]" />
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#0a192f] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-[14px] leading-relaxed font-medium">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Our Process Section */}
      <section className="relative w-full bg-white py-10 md:py-16 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-start max-w-3xl mb-10 md:mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
                {service.process.subtitle}
              </span>
              <div className="w-12 h-[2px] bg-[#dbeafe]" />
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-[#0a192f] leading-[1.2] tracking-tight">
              {service.process.headline.part1}{" "}
              <span className="text-[#0066ff]">{service.process.headline.highlight}</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {service.process.steps.map((step: any, index: number) => {
              const ProcessIcon = iconMap[step.icon] || Settings;
              const isLast = index === service.process.steps.length - 1;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2, margin: "-60px" }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.15 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Connection Arrow (hidden on mobile, visible on lg) */}
                  {!isLast && (
                    <div className="hidden lg:flex absolute top-12 -right-2 xl:-right-4 translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none items-center justify-center">
                      <ArrowRight className="text-[#93c5fd] w-7 h-7 stroke-[1.5]" />
                    </div>
                  )}

                  {/* Icon Circle */}
                  <div className="relative z-10 w-24 h-24 rounded-full bg-[#f0f7ff] flex items-center justify-center mb-6 group-hover:bg-[#0066ff] transition-colors duration-300">
                    {/* Number Badge */}
                    <div className="absolute -top-1 -left-4 w-11 h-11 rounded-full bg-[#e0efff] flex items-center justify-center text-[13px] font-extrabold text-[#0066ff]">
                      {step.id}
                    </div>
                    <ProcessIcon className="w-10 h-10 text-[#0066ff] stroke-[2] group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="text-[18px] font-extrabold text-[#0a192f] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-[14px] leading-relaxed font-medium px-4">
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
