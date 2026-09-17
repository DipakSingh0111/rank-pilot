"use client";

import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Building2,
  ChevronDown,
  FileText,
  Settings,
  ShieldCheck,
  Pen,
  Lock,
  ArrowRight,
} from "lucide-react";
import { Caveat } from "next/font/google";
import data from "../../data/data.json";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const iconMap: Record<string, any> = {
  User,
  Mail,
  Phone,
  Building2,
  FileText,
  Settings,
  ShieldCheck,
};

type QuoteField = {
  name: string;
  label: string;
  type: string;
  icon: string;
};

type QuoteFeature = {
  icon: string;
  title: string;
  description: string;
};

export default function QuoteSection() {
  const { getQuotePage } = data as {
    getQuotePage: {
      subtitle: string;
      headline: { part1: string; part2: string; highlight: string };
      description: string;
      features: QuoteFeature[];
      form: {
        title: string;
        step: string;
        fields: QuoteField[];
        dropdown: { label: string; options: string[] };
        submitText: string;
        secureNote: string;
      };
    };
  };

  const [projectText, setProjectText] = useState("");
  const maxChars = 500;

  return (
    <section className="relative overflow-x-clip bg-white site-pad py-14 md:py-20">
      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        {/* Left column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#0066FF]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0066FF]">
                {getQuotePage.subtitle}
              </span>
            </div>

            <h2 className="mb-5 text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#0a192f] md:text-[42px] xl:text-[48px]">
              {getQuotePage.headline.part1}
              <br />
              {getQuotePage.headline.part2}{" "}
              <span className="text-[#0066FF]">
                {getQuotePage.headline.highlight}
              </span>
            </h2>

            <p className="mb-8 max-w-[480px] text-[15px] font-medium leading-relaxed text-[#64748b] md:mb-10">
              {getQuotePage.description}
            </p>
          </motion.div>

          {/*
            Reference composition:
            features (left) + tilted script
            large soft blue circle + desk photo overlapping on the right
          */}
          <div className="relative mt-2 h-[380px] w-full overflow-visible md:h-[420px] lg:h-[440px]">
            {/* Blue circle — behind image */}
            <div
              aria-hidden
              className="absolute bottom-0 right-0 z-[1] h-[280px] w-[280px] rounded-full bg-[#d9e8ff] md:h-[340px] md:w-[340px] lg:h-[360px] lg:w-[360px]"
            />

            {/* Features */}
            <div className="relative z-[3] w-[min(100%,300px)] space-y-6 pt-2">
              {getQuotePage.features.map((feature, idx) => {
                const FeatureIcon = iconMap[feature.icon] || Settings;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                      delay: idx * 0.1,
                    }}
                    className="flex items-start gap-3.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eaf2ff] md:h-12 md:w-12">
                      <FeatureIcon
                        className="h-5 w-5 text-[#1e3a8a]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <div>
                      <h4 className="text-[15px] font-bold text-[#0a192f] md:text-[16px]">
                        {feature.title}
                      </h4>
                      <p className="mt-0.5 text-[13px] font-medium leading-snug text-[#64748b]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Script */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="absolute bottom-[80px] left-0 z-[3] origin-left -rotate-[9deg] md:bottom-[88px]"
            >
              <p
                className={`${caveat.className} text-[38px] leading-[0.92] text-[#8b9aab] md:text-[46px]`}
              >
                Let&apos;s
                <br />
                Build Together
              </p>
              <svg
                className="ml-1 mt-1 h-2.5 w-[155px] text-[#a9b6c4]"
                viewBox="0 0 168 10"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 7C42 2.5 118 2.5 166 7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Desk photo ON TOP of blue circle */}
            <div className="absolute bottom-0 right-0 z-[2] w-[65%] max-w-[380px] md:w-[60%] md:max-w-[420px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/quote-workspace.png"
                alt="Workspace laptop and notebook"
                className="h-auto w-full select-none object-contain object-bottom"
              />
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="relative z-20 rounded-[24px] border border-[#e8eef5] bg-white p-7 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] md:p-9 lg:sticky lg:top-[160px] lg:p-10">
            <div className="mb-7 flex items-start justify-between gap-4">
              <h3 className="text-[24px] font-extrabold text-[#0a192f] md:text-[26px]">
                {getQuotePage.form.title}
              </h3>
              <div className="flex flex-col items-end gap-2 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#94a3b8]">
                  {getQuotePage.form.step}
                </span>
                <div className="flex h-1.5 w-[72px] overflow-hidden rounded-full bg-[#e2e8f0]">
                  <div className="h-full w-1/2 rounded-full bg-[#0066FF]" />
                </div>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {getQuotePage.form.fields.map((field) => {
                  const FieldIcon = iconMap[field.icon] || User;
                  return (
                    <div key={field.name} className="relative">
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.label}
                        className="w-full rounded-xl border border-[#e2e8f0] bg-white py-3.5 pl-4 pr-12 text-[14px] font-medium text-[#0f172a] placeholder:text-[#94a3b8] transition-all focus:border-[#0066FF] focus:outline-none focus:ring-4 focus:ring-[#0066FF]/10"
                      />
                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                        <FieldIcon className="h-[18px] w-[18px]" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="relative">
                <select
                  defaultValue=""
                  name="service"
                  className="w-full appearance-none rounded-xl border border-[#e2e8f0] bg-white py-3.5 pl-4 pr-12 text-[14px] font-medium text-[#0f172a] transition-all focus:border-[#0066FF] focus:outline-none focus:ring-4 focus:ring-[#0066FF]/10"
                >
                  <option value="" disabled>
                    {getQuotePage.form.dropdown.label}
                  </option>
                  {getQuotePage.form.dropdown.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                  <ChevronDown className="h-5 w-5" />
                </div>
              </div>

              <div className="relative">
                <textarea
                  name="project"
                  rows={5}
                  maxLength={maxChars}
                  value={projectText}
                  onChange={(e) => setProjectText(e.target.value)}
                  placeholder="Tell us about your project *"
                  className="w-full resize-none rounded-xl border border-[#e2e8f0] bg-white py-3.5 pl-4 pr-12 text-[14px] font-medium text-[#0f172a] placeholder:text-[#94a3b8] transition-all focus:border-[#0066FF] focus:outline-none focus:ring-4 focus:ring-[#0066FF]/10"
                />
                <div className="pointer-events-none absolute right-4 top-4 text-[#94a3b8]">
                  <Pen className="h-[18px] w-[18px]" />
                </div>
                <div className="absolute bottom-3 right-4 text-[11px] font-semibold text-[#94a3b8]">
                  {projectText.length}/{maxChars}
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#0066FF] py-4 text-[15px] font-bold text-white shadow-[0_12px_28px_-8px_rgba(0,102,255,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#0052cc]"
              >
                {getQuotePage.form.submitText}
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center gap-2 pt-1 text-[#64748b]">
                <Lock className="h-3.5 w-3.5" />
                <span className="text-[12px] font-medium">
                  {getQuotePage.form.secureNote}
                </span>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
