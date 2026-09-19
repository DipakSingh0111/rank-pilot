"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Search, 
  Megaphone, 
  Box, 
  PenTool, 
  Code, 
  Mail, 
  BarChart, 
  Users, 
  PieChart 
} from "lucide-react";
import { site, SectionProps, ServicesPageData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  Search,
  Megaphone,
  Box,
  PenTool,
  Code,
  Mail,
  BarChart,
  Users,
  PieChart,
};

export default function ServicesGrid({ data, className }: SectionProps<ServicesPageData> = {}) {
  const servicesPage = data || site.servicesPage;

  return (
    <section className="relative w-full bg-[#f8fafc] py-12 md:py-16 site-pad overflow-hidden">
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
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-[#0066ff]" />
            <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
              {servicesPage.subtitle}
            </span>
            <div className="w-10 h-[2px] bg-[#0066ff]" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a192f] leading-[1.2] tracking-tight mb-6">
            {servicesPage.headline.part1}{" "}
            <span className="text-[#0066ff]">{servicesPage.headline.highlight}</span>
          </h2>

          <p className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium">
            {servicesPage.description}
          </p>
        </motion.div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesPage.items.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                className="relative bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_15px_40px_-10px_rgba(0,102,255,0.15)] transition-all duration-300 flex flex-col h-full group hover:-translate-y-1"
              >
                {/* Number Pill Top Right */}
                <div className="absolute top-6 right-6 px-2.5 py-1 bg-[#f0f7ff] text-[#0066ff] rounded-md text-[11px] font-black tracking-widest">
                  {service.id}
                </div>

                <div className="flex items-start gap-5 flex-grow mt-2">
                  {/* Icon Area */}
                  <div className="w-14 h-14 rounded-2xl bg-[#f0f7ff] flex items-center justify-center shrink-0 group-hover:bg-[#0066ff] transition-colors duration-300">
                    {IconComponent && (
                      <IconComponent className="w-6 h-6 text-[#0066ff] stroke-[2.5] group-hover:text-white transition-colors duration-300" />
                    )}
                  </div>
                  
                  {/* Content Area */}
                  <div className="flex flex-col flex-grow">
                    <h3 className="text-[18px] md:text-[20px] font-extrabold text-[#0a192f] mb-3 leading-tight pr-8">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-[14px] leading-[1.6] mb-6 font-medium">
                      {service.description}
                    </p>
                    
                    {/* Learn More Link */}
                    <div className="mt-auto pt-2">
                      <Link
                        href={service.link}
                        className="inline-flex items-center gap-2 text-[#0066ff] font-bold text-[14px] hover:text-blue-800 transition-colors group/link"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover/link:translate-x-1" />
                      </Link>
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
