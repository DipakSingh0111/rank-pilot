"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Rocket, TrendingUp, Layers, Building, Headphones, Settings, BarChart2, ShieldCheck } from "lucide-react";
import { site, SectionProps, PricingPageData } from "@/data";

const iconMap: any = {
  Rocket,
  TrendingUp,
  Layers,
  Building,
  Headphones,
  Settings,
  BarChart2,
  ShieldCheck
};

export default function PricingGrid({ data, className }: SectionProps<PricingPageData> = {}) {
  const pricingPage = data || site.pricingPage;
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="relative w-full bg-[#f8fafc] py-10 md:py-16 site-pad overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10"
        >
          {/* Pill label */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-[#0066ff]" />
            <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
              {pricingPage.subtitle}
            </span>
            <div className="w-10 h-[2px] bg-[#0066ff]" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a192f] leading-[1.2] tracking-tight mb-6">
            {pricingPage.headline.part1}{" "}
            <span className="text-[#0066ff]">{pricingPage.headline.highlight}</span>
          </h2>

          <p className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium mb-8">
            {pricingPage.description}
          </p>

          {/* Toggle Switch */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-8 py-2.5 rounded-full text-[14px] font-bold transition-all duration-300 ${
                !isYearly ? "bg-[#0a192f] text-white shadow-md" : "bg-transparent text-slate-500 hover:text-[#0a192f]"
              }`}
            >
              Monthly
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsYearly(true)}
                className={`px-8 py-2.5 rounded-full text-[14px] font-bold transition-all duration-300 ${
                  isYearly ? "bg-[#0a192f] text-white shadow-md" : "bg-transparent text-slate-500 hover:text-[#0a192f]"
                }`}
              >
                Yearly
              </button>
              <span className="bg-[#e0f0ff] text-[#0066ff] px-3 py-1 rounded-full text-[12px] font-bold mr-2">
                Save 20%
              </span>
            </div>
          </div>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pricingPage.plans.map((plan: any, index: number) => {
            const PlanIcon = iconMap[plan.icon] || Rocket;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl p-8 flex flex-col border border-slate-100 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_50px_-15px_rgba(10,25,47,0.3)] hover:bg-[#003399] transition-all duration-500 overflow-hidden"
              >
                {/* Popular Badge (Always visible on the popular plan, or visible on hover? Let's just keep it on the designated popular plan) */}
                {plan.popular && (
                  <div className="absolute top-4 right-4 bg-[#7dd3fc] text-[#0a192f] px-4 py-1.5 rounded-full text-[12px] font-bold flex items-center gap-1.5 shadow-sm">
                    <span className="text-[14px]">👑</span> Most Popular
                  </div>
                )}

                <div className="w-14 h-14 rounded-full bg-[#f0f7ff] flex items-center justify-center mb-6 group-hover:bg-[#1a4db3] transition-colors duration-500">
                  <PlanIcon className="w-7 h-7 text-[#0066ff] group-hover:text-white stroke-[2]" />
                </div>

                <h3 className="text-[22px] font-black text-[#0a192f] mb-2 group-hover:text-white transition-colors duration-500">
                  {plan.name}
                </h3>
                
                <p className="text-[14px] font-medium text-slate-500 mb-6 min-h-[42px] group-hover:text-blue-100 transition-colors duration-500">
                  {plan.description}
                </p>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black text-[#0066ff] group-hover:text-white transition-colors duration-500">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-[14px] font-medium text-slate-500 group-hover:text-blue-200 transition-colors duration-500">
                      {plan.period}
                    </span>
                  )}
                </div>

                <div className="flex-grow space-y-4 mb-6">
                  {plan.features.map((feature: string, fIndex: number) => (
                    <div key={fIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0066ff] group-hover:text-[#7dd3fc] shrink-0 stroke-[2.5] transition-colors duration-500" />
                      <span className="text-[14px] font-medium text-slate-600 leading-snug group-hover:text-white transition-colors duration-500">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/quote"
                  className="w-full py-2.5 rounded-full text-[15px] font-bold border-2 transition-all duration-300 mt-auto flex items-center justify-center gap-2 bg-transparent border-[#0066ff] text-[#0066ff] hover:bg-[#0066ff] hover:text-white group-hover:bg-white group-hover:border-white group-hover:text-[#003399]"
                >
                  {plan.cta} <span className="text-[18px]">→</span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Feature Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="bg-white rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-4 border border-slate-100 shadow-sm"
        >
          {pricingPage.features.map((feature: any, index: number) => {
            const FeatureIcon = iconMap[feature.icon] || Settings;
            return (
              <div key={index} className="flex items-center gap-4 flex-1">
                <div className="w-14 h-14 rounded-full bg-[#f0f7ff] flex items-center justify-center shrink-0">
                  <FeatureIcon className="w-7 h-7 text-[#0066ff] stroke-[2]" />
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-[#0a192f]">
                    {feature.title}
                  </h4>
                  <p className="text-[12px] font-medium text-slate-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
