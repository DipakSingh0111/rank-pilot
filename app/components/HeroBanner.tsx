"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  BarChart3,
  Users,
  Target,
  ShieldCheck,
  X,
} from "lucide-react";
import Reveal from "./common/Reveal";
import { site, SectionProps, HeroBannerData } from "@/data";

const iconMap: Record<string, React.ElementType> = {
  BarChart3,
  Users,
  Target,
  ShieldCheck,
};

export default function HeroBanner({ data, className }: SectionProps<HeroBannerData> = {}) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const heroBanner =
    data || site.heroBanner;
  const features = heroBanner.features.map((f) => ({
    icon: iconMap[f.icon],
    label: f.label,
  }));

  const [badgePart1, badgePart2, badgePart3] = heroBanner.badge.split(" | ");

  return (
    <section className="relative w-full overflow-hidden bg-[#f4f8ff]">
      {/* Desktop / tablet: image at natural ratio, text overlaid on left */}
      <div className="relative hidden w-full md:block">
        <Image
          src={heroBanner.image.src}
          alt={heroBanner.image.alt}
          width={heroBanner.image.width}
          height={heroBanner.image.height}
          priority
          sizes="100vw"
          className="h-auto w-full select-none"
        />

        <div className="absolute inset-0 z-10 site-pad">
          <div className="mx-auto flex h-full w-full max-w-[1400px] items-center">
            <Reveal className="w-[65%] max-w-[560px] space-y-4 md:space-y-5 lg:w-[50%] lg:space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8a94a6] lg:text-[12px]">
                {badgePart1} <span className="mx-1 text-[#c5cad3]">|</span>{" "}
                {badgePart2} <span className="mx-1 text-[#c5cad3]">|</span>{" "}
                {badgePart3}
              </p>

              <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-[#0b1220] md:text-[36px] lg:text-[48px] xl:text-[58px]">
                {heroBanner.headline.part1}{" "}
                <span className="relative inline-block text-[#0066FF]">
                  {heroBanner.headline.highlight}
                  <svg
                    className="absolute -bottom-1 left-0 h-2.5 w-full text-[#0066FF] lg:h-3"
                    viewBox="0 0 220 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path
                      d="M2 8.5C48 3 160 2.5 218 8.5"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                {heroBanner.headline.part2}
              </h1>

              <p className="max-w-[440px] text-[14px] leading-relaxed text-[#6b7280] lg:text-[16px]">
                {heroBanner.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 lg:gap-6">
                <Link
                  href={heroBanner.ctaPrimary.url}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,102,255,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0052cc] md:px-6 md:py-3 lg:px-7 lg:py-3.5 lg:text-[15px]"
                >
                  {heroBanner.ctaPrimary.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="group cursor-pointer inline-flex items-center gap-3 text-[14px] font-semibold text-[#4b5563] transition-colors hover:text-[#0066FF] lg:text-[15px]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-[#0066FF] text-[#0066FF] transition-all group-hover:bg-[#0066FF] group-hover:text-white lg:h-11 lg:w-11">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                  {heroBanner.ctaSecondary.label}
                </button>
              </div>

              <div className="flex flex-wrap items-start gap-x-4 gap-y-4 pt-4 md:gap-x-5 md:ml-10 lg:gap-x-6 lg:ml-16 xl:ml-20 xl:gap-x-8 lg:pt-6">
                {features.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 md:gap-2"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#0066FF] md:h-5 md:w-5 lg:h-[22px] lg:w-[22px]"
                      strokeWidth={2}
                    />
                    <span className="text-[10px] font-bold leading-tight text-[#0b1220] md:text-[11px] lg:text-[13px]">
                      {label.split(" ")[0]}
                      <br />
                      {label.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Mobile: stacked layout so image isn't cropped */}
      <div className="flex flex-col md:hidden">
        <Reveal className="site-pad space-y-5 py-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8a94a6]">
            {badgePart1} <span className="mx-1 text-[#c5cad3]">|</span>{" "}
            {badgePart2} <span className="mx-1 text-[#c5cad3]">|</span>{" "}
            {badgePart3}
          </p>

          <h1 className="text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#0b1220]">
            {heroBanner.headline.part1}{" "}
            <span className="relative inline-block text-[#0066FF]">
              {heroBanner.headline.highlight}
              <svg
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#0066FF]"
                viewBox="0 0 220 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M2 8.5C48 3 160 2.5 218 8.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            {heroBanner.headline.part2}
          </h1>

          <p className="text-[15px] leading-relaxed text-[#6b7280]">
            {heroBanner.description}
          </p>

          <div className="flex flex-col gap-4 pt-1">
            <Link
              href={heroBanner.ctaPrimary.url}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#0066FF] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,102,255,0.55)]"
            >
              {heroBanner.ctaPrimary.label}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="cursor-pointer inline-flex w-fit items-center gap-3 text-[15px] font-semibold text-[#4b5563]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[#0066FF] text-[#0066FF]">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              {heroBanner.ctaSecondary.label}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon
                  className="h-5 w-5 shrink-0 text-[#0066FF]"
                  strokeWidth={2}
                />
                <span className="text-[12px] font-bold leading-tight text-[#0b1220]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="relative w-full">
          <Image
            src={heroBanner.image.src}
            alt={heroBanner.image.alt}
            width={heroBanner.image.width}
            height={heroBanner.image.height}
            priority
            sizes="100vw"
            className="h-auto w-full object-cover object-right"
            style={{ objectPosition: "78% center" }}
          />
        </div>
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
