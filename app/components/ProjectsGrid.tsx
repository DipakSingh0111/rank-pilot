"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { site, SectionProps, ProjectsPageData } from "@/data";

export default function ProjectsGrid({ data, className }: SectionProps<ProjectsPageData> = {}) {
  const projectsPage = data || site.projectsPage;

  return (
    <section className="relative w-full bg-white py-10 md:py-16 site-pad overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 md:mb-12 -mx-2 sm:mx-auto"
        >
          {/* Pill label */}
          <div className="flex items-center justify-center gap-3 mb-5 md:mb-6">
            <div className="w-8 md:w-12 h-[2px] bg-gradient-to-r from-transparent to-[#0066ff]" />
            <span className="text-[#0066ff] font-bold text-[12px] md:text-[14px] tracking-[0.2em] uppercase">
              {projectsPage.subtitle}
            </span>
            <div className="w-8 md:w-12 h-[2px] bg-gradient-to-l from-transparent to-[#0066ff]" />
          </div>

          <h2 className="text-[32px] sm:text-4xl lg:text-5xl font-black text-[#0a192f] leading-[1.15] tracking-tight mb-6 flex flex-col sm:block gap-1">
            <span>{projectsPage.headline.part1}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066ff] to-[#00c6ff] sm:ml-2">
              {projectsPage.headline.highlight}
            </span>
          </h2>

          <p className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium">
            {projectsPage.description}
          </p>
        </motion.div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsPage.items.map((project: any, index: number) => {
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40px_-15px_rgba(0,102,255,0.15)] transition-all duration-300 flex flex-col group hover:-translate-y-2 overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                
                {/* Content Area */}
                <div className="flex flex-col flex-grow p-6 lg:p-8">
                  {/* Category Pill */}
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full border border-blue-200 text-[#0052ff] bg-blue-50/50 text-[11px] font-bold tracking-wider uppercase">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-[20px] font-extrabold text-[#0a192f] mb-3 leading-tight group-hover:text-[#0066ff] transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-500 text-[14px] leading-[1.6] font-medium">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
