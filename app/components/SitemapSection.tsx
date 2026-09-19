"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site, SectionProps, SitemapPageData } from "@/data";

export default function SitemapSection({ data, className }: SectionProps<SitemapPageData> = {}) {
  const sitemapPage = data || site.sitemapPage;

  return (
    <section className="w-full bg-[#f8fafc] py-16 md:py-24 site-pad min-h-screen">
      <div className="max-w-[1500px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {sitemapPage.categories.map((category: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }}
              className="bg-white rounded-[20px] p-6 md:p-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.04)] border border-slate-100 hover:border-[#0066ff]/20 transition-colors"
            >
              <h3 className="text-[20px] font-bold text-[#0a192f] mb-4 pb-4 border-b border-slate-100">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.links.map((link: any, linkIdx: number) => (
                  <li key={linkIdx}>
                    <Link 
                      href={link.url}
                      className="group flex items-center justify-between py-1.5 text-[14.5px] text-slate-600 font-medium hover:text-[#0066ff] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066ff] transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
