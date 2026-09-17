"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import data from "../../data/data.json";

type Metric = { value: string; label: string };

type CaseStudy = {
  id: string;
  slug: string;
  category: string;
  image: string;
  title: string;
  description: string;
  metrics: Metric[];
};

export default function CaseStudiesGrid() {
  const { caseStudiesPage } = data as {
    caseStudiesPage: {
      subtitle: string;
      headline: { part1: string; highlight: string };
      description: string;
      items: CaseStudy[];
    };
  };

  return (
    <section className="relative w-full overflow-hidden bg-white site-pad py-14 md:py-20">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-[#0066FF]" />
            <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0066FF]">
              {caseStudiesPage.subtitle}
            </span>
            <span className="h-[2px] w-10 rounded-full bg-[#0066FF]" />
          </div>

          <h2 className="text-[34px] font-extrabold leading-tight tracking-tight text-[#0a192f] md:text-[44px]">
            {caseStudiesPage.headline.part1}{" "}
            <span className="text-[#0066FF]">
              {caseStudiesPage.headline.highlight}
            </span>
          </h2>

          <p className="mt-4 text-[15px] font-medium leading-relaxed text-[#64748b] md:text-[16px]">
            {caseStudiesPage.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {caseStudiesPage.items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-[#e8eef5] bg-white shadow-[0_12px_36px_-18px_rgba(15,23,42,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,102,255,0.2)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="mb-3 inline-flex w-fit items-center rounded-full border border-[#dbe7ff] bg-[#f5f9ff] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0066FF]">
                  {item.category}
                </span>

                <h3 className="text-[18px] font-extrabold leading-snug text-[#0a192f] transition-colors group-hover:text-[#0066FF] md:text-[19px]">
                  {item.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-[14px] font-medium leading-relaxed text-[#64748b]">
                  {item.description}
                </p>

                <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-xl bg-[#eef5ff]">
                  {item.metrics.map((metric, i) => (
                    <div
                      key={metric.label}
                      className={`px-2 py-3 text-center ${
                        i > 0 ? "border-l border-[#d7e6ff]" : ""
                      }`}
                    >
                      <p className="text-[16px] font-extrabold text-[#0066FF] md:text-[17px]">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold leading-tight text-[#64748b] md:text-[11px]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/case-studies/${item.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-[#0066FF] transition-all hover:gap-3"
                >
                  Read Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
