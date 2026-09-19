"use client";

import {
  Users,
  Target,
  Share2,
  BarChart3,
  Search,
  Megaphone,
  Store,
  TrendingUp,
  ClipboardList,
  Rocket,
  LineChart,
  Check,
  ArrowRight,
  FilePenLine,
  Settings,
  ShoppingBag,
  PieChart,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

type IndustryDetailsData = {
  title: string;
  image: string;
  details: {
    overviewLabel: string;
    overviewTitle: string;
    overviewDescription: string;
    overviewExtra?: string;
    features: { icon: string; title: string; description: string }[];
    sideCard: {
      title: string;
      description: string;
      points: string[];
      image: string;
    };
    servicesLabel: string;
    servicesTitle: string;
    services: { icon: string; title: string; description: string }[];
    processLabel: string;
    processTitle: string;
    process: {
      number: string;
      icon: string;
      title: string;
      description: string;
    }[];
  };
};

const iconMap: Record<string, LucideIcon> = {
  Users,
  Target,
  Share2,
  BarChart3,
  Search,
  Megaphone,
  Store,
  TrendingUp,
  ClipboardList,
  Rocket,
  LineChart,
  FilePenLine,
  Settings,
  ShoppingBag,
  PieChart,
};

function SectionLabel({
  children,
  center = false,
}: {
  children: string;
  center?: boolean;
}) {
  if (center) {
    return (
      <div className="mb-2 flex items-center justify-center gap-3">
        <span className="h-[2px] w-8 rounded-full bg-[#0066FF]" />
        <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0066FF]">
          {children}
        </span>
        <span className="h-[2px] w-8 rounded-full bg-[#0066FF]" />
      </div>
    );
  }

  return (
    <div className="mb-2 flex items-center gap-3">
      <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0066FF]">
        {children}
      </span>
      <span className="h-[2px] w-10 rounded-full bg-[#93c5fd]" />
    </div>
  );
}

export default function IndustryDetails({
  industry,
}: {
  industry: IndustryDetailsData;
}) {
  const d = industry.details;

  return (
    <div className="bg-white">
      {/* Overview */}
      <section className="site-pad py-10 md:py-12">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col lg:col-span-6"
          >
            <SectionLabel>{d.overviewLabel}</SectionLabel>
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[34px]">
              {d.overviewTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] font-medium leading-relaxed text-[#64748b]">
              {d.overviewDescription}
            </p>
            {d.overviewExtra && (
              <p className="mt-3 max-w-2xl text-[15px] font-medium leading-relaxed text-[#64748b]">
                {d.overviewExtra}
              </p>
            )}

            <div className="mt-6 grid flex-1 grid-cols-1 content-start gap-4 sm:grid-cols-2">
              {d.features.map((feature) => {
                const Icon = iconMap[feature.icon] || Users;
                return (
                  <div
                    key={feature.title}
                    className="flex h-full items-start gap-3.5 rounded-2xl border border-[#e8eef5] bg-[#f8fbff] p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eaf2ff] text-[#0066FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#0a192f]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium leading-relaxed text-[#64748b]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid h-full min-h-[440px] grid-cols-1 overflow-hidden rounded-[28px] bg-[#e8f2ff] md:grid-cols-2 lg:col-span-6"
          >
            <div className="flex flex-col justify-center px-6 py-7 md:px-7 md:py-8">
              <h3 className="text-[22px] font-extrabold leading-snug text-[#0a192f] md:text-[24px]">
                {d.sideCard.title}
              </h3>
              <p className="mt-3 text-[14px] font-medium leading-relaxed text-[#556080]">
                {d.sideCard.description}
              </p>
              <ul className="mt-5 space-y-3">
                {d.sideCard.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0066FF] text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-[14px] font-medium text-[#475569]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-tl-[80px] md:min-h-full md:rounded-tl-[120px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.sideCard.image}
                alt={industry.title}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#f4f8ff] site-pad py-10 md:py-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-7 md:mb-8">
            <SectionLabel>{d.servicesLabel}</SectionLabel>
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
              {d.servicesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.services.map((service, index) => {
              const Icon = iconMap[service.icon] || Search;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="rounded-2xl bg-white p-6 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.12)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e8f1ff] text-[#0b4fd6]">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="text-[16px] font-bold text-[#0a192f]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-medium leading-relaxed text-[#64748b]">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white site-pad pb-12 pt-2 md:pb-14 md:pt-4">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 md:mb-10">
            <SectionLabel>{d.processLabel}</SectionLabel>
            <h2 className="text-[26px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
              {d.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {d.process.map((step, index) => {
              const Icon = iconMap[step.icon] || Search;
              const isLast = index === d.process.length - 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="relative"
                >
                  {!isLast && (
                    <div className="pointer-events-none absolute top-[26px] right-0 z-10 hidden translate-x-1/2 -translate-y-1/2 lg:flex">
                      <ArrowRight
                        className="h-[18px] w-[18px] text-[#0b4fd6]"
                        strokeWidth={2.5}
                      />
                    </div>
                  )}

                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-[#0b4fd6]">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
                    </div>
                    <span className="text-[42px] font-bold leading-none tracking-tight text-[#93c5fd] md:text-[48px]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-[18px] font-extrabold text-[#0a192f]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#475569]">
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
