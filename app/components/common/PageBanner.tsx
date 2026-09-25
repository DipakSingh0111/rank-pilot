"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

export default function PageBanner({ title, breadcrumbs }: PageBannerProps) {
  return (
    <section className="site-pad relative flex w-full items-center justify-center overflow-hidden bg-[#f4f2ff] py-16 md:py-20 lg:py-24">
      {/* Background */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-200/50 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-100/50 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2 pointer-events-none" />

      {/* Decorative Sphere */}
      <div
        className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-32 h-32 md:w-48 md:h-48 rounded-full z-0 pointer-events-none opacity-90"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #a78bfa, #6366f1, #312e81)",
          boxShadow: "-10px 20px 40px rgba(99, 102, 241, 0.4)",
        }}
      />

      {/* Decorative Pink Star */}
      <div className="absolute right-4 md:right-16 top-1/2 -translate-y-1/2 z-0 pointer-events-none opacity-80">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 md:w-12 md:h-12 text-[#ff4b82] animate-[spin_10s_linear_infinite]"
        >
          <path
            d="M20 0C21 8.5 25.5 14.5 34 15.5L40 16.5C31.5 17.5 27 22 26 30.5L25 36.5C24 28 19.5 22 11 21L5 20C13.5 19 18 14.5 19 6L20 0Z"
            fill="currentColor"
          />
          <path
            d="M32.5 5.5C31 10.5 32 15 37.5 17.5L41.5 19C36.5 20.5 32.5 24 33.5 29L34.5 32.5C32.5 28 28.5 25 23 24L19 23C24.5 21.5 27.5 18 27.5 13L28.5 9.5Z"
            fill="currentColor"
            className="opacity-50"
          />
          <path
            d="M7 5.5C9.5 9 8 13.5 3.5 14.5L0 15.5C4.5 17.5 7.5 21.5 6 26.5L5 30C7 26 10.5 23.5 15.5 23.5L19 23.5C14.5 21 11.5 18 12 13L13 9.5Z"
            fill="currentColor"
            className="opacity-50"
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-4xl mx-auto space-y-4"
      >
        <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-[#0b1220] tracking-tight">
          {title}
        </h1>

        <nav aria-label="Breadcrumb" className="w-full">
          <ul className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 text-[14px] md:text-[15px] font-semibold text-slate-600 px-4">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-x-1.5">
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="whitespace-nowrap hover:text-[#0066ff] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="whitespace-nowrap text-[#0b1220] font-bold">
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && (
                    <ChevronRight className="w-5 h-5 text-slate-400 stroke-[3] shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </motion.div>
    </section>
  );
}
