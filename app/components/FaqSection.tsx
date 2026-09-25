"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { site, SectionProps, FaqPageData } from "@/data";

export default function FaqSection({ data, className }: SectionProps<FaqPageData> = {}) {
  const faqPage = data || site.faqPage;
  const [openId, setOpenId] = useState<string>("01");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  return (
    <section className="relative w-full bg-[#f8fafc] py-12 md:py-16 lg:py-20 site-pad overflow-hidden min-h-screen">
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
              {faqPage.subtitle}
            </span>
            <div className="w-10 h-[2px] bg-[#0066ff]" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a192f] leading-[1.2] tracking-tight mb-6">
            {faqPage.headline.part1}{" "}
            <span className="text-[#0066ff]">{faqPage.headline.highlight}</span>
          </h2>

          <p className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium">
            {faqPage.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left: FAQ Accordion */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {faqPage.faqs.map((faq: any, idx: number) => {
              const isOpen = openId === faq.id;
              
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }}
                  className={`overflow-hidden rounded-[16px] transition-all duration-300 ${
                    isOpen 
                      ? "bg-[#f0f7ff] border border-[#d6eaff]" 
                      : "bg-white border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:border-[#0066ff]/30"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                  >
                    <div className="flex items-center gap-4 pr-6">
                      <span className="w-12 h-12 rounded-full bg-[#d6eaff] text-[#0066ff] flex items-center justify-center font-bold text-[14px] shrink-0">
                        {faq.id}
                      </span>
                      <h4 className={`text-[15px] md:text-[16px] font-bold ${isOpen ? "text-[#0a192f]" : "text-slate-700"}`}>
                        {faq.question}
                      </h4>
                    </div>
                    <div className="shrink-0">
                      {isOpen ? (
                        <div className="w-8 h-8 rounded-full bg-[#0066ff]/10 text-[#0066ff] flex items-center justify-center">
                          <Minus className="w-5 h-5 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                          <Plus className="w-5 h-5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-5 md:px-6 pb-6 pt-2 pl-[4.5rem]">
                          <p className="text-[14.5px] text-slate-600 font-medium leading-[1.7]">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Sidebar Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative bg-[#eef6ff] rounded-[24px] overflow-hidden sticky top-32 border border-[#d6eaff] h-full min-h-[500px]">
              {/* Background Image that covers the card */}
              <Image
                src={faqPage.sidebar.image}
                alt="Contact Us"
                fill
                className="object-cover"
              />
              {/* Top Gradient Overlay so text is readable */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#f4faff] via-[#f4faff]/95 via-60% to-transparent to-[85%]"></div>
              
              {/* Content on top */}
              <div className="relative z-10 p-8 md:p-12">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-[2px] bg-[#0066ff]" />
                  <span className="text-[#0066ff] font-bold text-[11px] tracking-widest uppercase">
                    {faqPage.sidebar.subtitle}
                  </span>
                </div>
                
                <h3 className="text-[40px] font-black text-[#0a192f] mb-4 leading-tight relative">
                  {faqPage.sidebar.title}
                  <span className="absolute -top-4 right-0 md:right-8 text-[#0066ff] font-serif italic text-2xl rotate-[-10deg] opacity-80" style={{fontFamily: "'Dancing Script', cursive"}}>
                    Your<br/>Growth Partner
                  </span>
                </h3>
                
                <p className="text-[15px] text-slate-700 font-medium mb-10 leading-relaxed max-w-sm">
                  {faqPage.sidebar.description}
                </p>
                
                <a href="/contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-[#0066ff] text-white rounded-full font-bold text-[15px] hover:bg-[#0052cc] transition-colors shadow-lg shadow-[#0066ff]/20 w-fit">
                  {faqPage.sidebar.cta} <span className="ml-2 text-[18px]">→</span>
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
