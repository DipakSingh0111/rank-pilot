"use client";

import React from "react";
import { motion } from "framer-motion";
import data from "../../data/data.json";

export default function TermsSection({ dataKey = "termsPage" }: { dataKey?: string }) {
  const sections = data.categories.RankPilot.sections as any;
  const pageData = sections[dataKey.charAt(0).toUpperCase() + dataKey.slice(1)]?.variants[`RankPilot${dataKey.charAt(0).toUpperCase() + dataKey.slice(1)}1`] || sections.TermsPage.variants.RankPilotTermsPage1;

  return (
    <section className="w-full bg-white py-12 md:py-16 site-pad min-h-screen">
      <div className="max-w-[1000px] mx-auto space-y-8">
        {pageData.sections.map((section: any, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
            className="border-b border-slate-100 pb-8 last:border-0 last:pb-0"
          >
            <h3 className="text-xl md:text-2xl font-bold text-[#0a192f] mb-3">
              {section.title}
            </h3>
            <p className="text-[15px] md:text-[16px] text-slate-600 leading-relaxed font-medium">
              {section.content}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
