"use client";

import Link from "next/link";
import {
  ShoppingCart,
  HeartPulse,
  Building2,
  GraduationCap,
  Hotel,
  Cpu,
  UtensilsCrossed,
  Factory,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import data from "../../data/data.json";

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  HeartPulse,
  Building2,
  GraduationCap,
  Hotel,
  Cpu,
  UtensilsCrossed,
  Factory,
};

type Industry = {
  slug: string;
  title: string;
  icon: string;
  image: string;
  description: string;
};

export default function IndustriesGrid() {
  const { industriesPage } = data as {
    industriesPage: {
      subtitle: string;
      headline: { part1: string; highlight: string };
      description: string;
      items: Industry[];
    };
  };

  return (
    <section className="relative w-full overflow-hidden bg-white site-pad py-12 md:py-14">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center md:mb-12"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-[#0066FF]" />
            <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0066FF]">
              {industriesPage.subtitle}
            </span>
            <span className="h-[2px] w-10 rounded-full bg-[#0066FF]" />
          </div>

          <h2 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#0a192f] md:text-[42px]">
            {industriesPage.headline.part1}{" "}
            <span className="text-[#0066FF]">
              {industriesPage.headline.highlight}
            </span>
          </h2>

          <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#64748b]">
            {industriesPage.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {industriesPage.items.map((item, index) => {
            const Icon = iconMap[item.icon] || ShoppingCart;
            return (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
              >
                <Link
                  href={`/industries/${item.slug}`}
                  className="group block overflow-hidden rounded-[20px] border border-[#e8eef5] bg-white shadow-[0_10px_30px_-16px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(0,102,255,0.2)]"
                >
                  <div className="relative">
                    <div className="relative aspect-[16/11] overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute -bottom-6 left-5 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0066FF] shadow-[0_8px_20px_-6px_rgba(0,102,255,0.2)]">
                      <Icon className="h-6 w-6 stroke-[2]" />
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3">
                    <h3 className="ml-[64px] text-[19px] font-extrabold text-[#0a192f]">
                      {item.title}
                    </h3>
                    <p className="mt-5 line-clamp-3 text-[14px] font-medium leading-relaxed text-[#64748b]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
