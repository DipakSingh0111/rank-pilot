"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, X } from "lucide-react";
import Reveal from "./common/Reveal";
import { site, SectionProps, CtaBannerData } from "@/data";

export default function CtaBanner({ data, className }: SectionProps<CtaBannerData> = {}) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const ctaBanner = data || site.ctaBanner;

  return (
    <section className="relative w-full flex items-center overflow-hidden py-12 md:py-16 site-pad">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src={ctaBanner.backgroundImage.src}
          alt={ctaBanner.backgroundImage.alt}
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        {/* Desktop Frosted Glass Overlay (Fades out to the right) */}
        <div
          className="hidden sm:block absolute inset-y-0 left-0 w-[65%] pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.8) 60%, rgba(255,255,255,0) 100%)",
            backdropFilter: "blur(12px)",
            WebkitMaskImage:
              "linear-gradient(to right, black 60%, transparent 100%)",
            maskImage: "linear-gradient(to right, black 60%, transparent 100%)",
          }}
        />
        
        {/* Mobile Overlay (Full width frosted glass) */}
        <div className="sm:hidden absolute inset-0 pointer-events-none bg-white/85 backdrop-blur-[8px]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <Reveal className="max-w-xl space-y-6">
          {/* Pill Badge */}
          <div className="inline-block px-3.5 py-1 bg-blue-100/80 text-blue-600 rounded-full text-[11px] md:text-xs font-semibold tracking-wider uppercase">
            {ctaBanner.badge}
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#031535] leading-[1.15] tracking-tight">
            {ctaBanner.headline.part1}{" "}
            <span className="text-blue-600">
              {ctaBanner.headline.highlight}
            </span>
          </h2>

          {/* Subtitle / Description */}
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-lg">
            {ctaBanner.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-5 pt-2">
            {/* Primary Blue Button */}
            <Link
              href={ctaBanner.primaryCta.url}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-cyan-400 hover:from-blue-700 hover:to-cyan-500 text-white font-medium text-xs md:text-sm px-6 py-3.5 rounded-full shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 group"
            >
              <span>{ctaBanner.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Play Video Trigger */}
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="inline-flex items-center gap-3 text-[#031535] hover:text-blue-600 font-bold text-xs md:text-sm transition-colors group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xs">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>
              <span>{ctaBanner.secondaryCta.label}</span>
            </button>
          </div>
        </Reveal>
      </div>

      {/* Video Modal Overlay */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
          <button
            onClick={() => setIsVideoOpen(false)}
            className="cursor-pointer absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 md:right-8 md:top-8"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-xl bg-black shadow-2xl">
            <video
              src="/images/video.mp4"
              controls
              autoPlay
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

