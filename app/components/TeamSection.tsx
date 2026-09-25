"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Reveal from "./common/Reveal";
import { site, SectionProps, TeamPageData } from "@/data";

export default function TeamSection({
  data,
  className,
}: SectionProps<TeamPageData> = {}) {
  const { teamSection } = data || site.teamPage;
  const team = teamSection.members;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(4);
  const [lastClicked, setLastClicked] = useState<"prev" | "next">("next");

  // Handle responsive
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else if (window.innerWidth < 1280) setVisibleCards(3);
      else setVisibleCards(4);
    };
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, team.length - visibleCards);

  const handlePrev = () => {
    setLastClicked("prev");
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setLastClicked("next");
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const getTranslateX = () => {
    if (currentIndex === 0) return "translateX(0)";
    if (visibleCards === 1)
      return `translateX(calc(-${currentIndex} * (100% + 24px)))`;
    if (visibleCards === 2)
      return `translateX(calc(-${currentIndex} * (50% + 12px)))`;
    if (visibleCards === 3)
      return `translateX(calc(-${currentIndex} * (33.333% + 8px)))`;
    return `translateX(calc(-${currentIndex} * (25% + 6px)))`;
  };

  return (
    <section className="relative w-full bg-white py-10 md:py-14 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute left-10 top-20 hidden md:grid grid-cols-3 gap-3 opacity-20 pointer-events-none z-0">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
        ))}
      </div>
      <div className="absolute right-10 bottom-20 hidden md:grid grid-cols-4 gap-3 opacity-20 pointer-events-none z-0">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
        ))}
      </div>

      <div className="site-container relative z-10 site-pad">
        {/* Top Header Section */}
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-blue-200" />
            <span className="text-[#0066ff] font-bold text-sm tracking-widest uppercase">
              {teamSection.badge}
            </span>
            <div className="h-[1px] w-12 bg-blue-200" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black text-[#0a192f] leading-[1.1] tracking-tight">
            {teamSection.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {teamSection.headline.highlight}
            </span>
          </h2>

          <p className="mx-auto max-w-xl pt-1 text-[15px] font-medium leading-relaxed text-slate-500 md:text-[16px]">
            {teamSection.description}
          </p>
        </Reveal>

        {/* Slider Section */}
        <Reveal className="relative">
          {/* Navigation Arrows */}
          <div className="absolute top-[40%] -translate-y-1/2 left-0 right-0 flex justify-between z-20 pointer-events-none -mx-2 md:-mx-4">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous Slide"
              className={`pointer-events-auto w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentIndex === 0
                  ? "bg-[#f1f5f9] text-slate-400 cursor-not-allowed opacity-50"
                  : lastClicked === "prev"
                    ? "bg-[#0066ff] hover:bg-blue-700 text-white shadow-[0_8px_16px_-6px_rgba(0,102,255,0.4)]"
                    : "bg-[#f0f7ff] hover:bg-[#e0efff] text-[#0066ff] shadow-sm"
              }`}
            >
              <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next Slide"
              className={`pointer-events-auto w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentIndex >= maxIndex
                  ? "bg-[#f1f5f9] text-slate-400 cursor-not-allowed opacity-50"
                  : lastClicked === "next"
                    ? "bg-[#0066ff] hover:bg-blue-700 text-white shadow-[0_8px_16px_-6px_rgba(0,102,255,0.4)]"
                    : "bg-[#f0f7ff] hover:bg-[#e0efff] text-[#0066ff] shadow-sm"
              }`}
            >
              <ArrowRight className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

          {/* Slider Carousel Window */}
          <div className="overflow-hidden pb-6">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] gap-6"
              style={{
                transform: getTranslateX(),
              }}
            >
              {team.map((member: any) => (
                <div
                  key={member.id}
                  className="w-full sm:w-[calc(50%-12px)] xl:w-[calc(25%-18px)] shrink-0"
                >
                  <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_10px_30px_-15px_rgba(0,0,0,0.08)] border border-slate-100 hover:shadow-[0_20px_40px_-15px_rgba(0,102,255,0.12)] transition-all duration-300 h-full flex flex-col group hover:-translate-y-1">
                    {/* Image Area */}
                    <Link
                      href={`/team/${member.id}`}
                      className="relative w-full aspect-[4/3] sm:aspect-square overflow-hidden bg-slate-100 block"
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop";
                        }}
                      />
                    </Link>

                    {/* Content Area */}
                    <div className="p-5 md:p-6 flex flex-col flex-grow bg-white relative z-20">
                      <Link
                        href={`/team/${member.id}`}
                        className="hover:text-[#0066ff] transition-colors"
                      >
                        <h3 className="text-xl md:text-[22px] font-bold text-[#0a192f] mb-1">
                          {member.name}
                        </h3>
                      </Link>
                      <p className="text-[#0066ff] font-semibold text-[13px] md:text-[14px] mb-3">
                        {member.role}
                      </p>
                      <p className="text-slate-500 text-[13px] md:text-[14px] leading-relaxed font-medium mb-4 flex-grow line-clamp-3">
                        {member.description}
                      </p>

                      {/* Socials */}
                      <div className="flex gap-3 mt-auto">
                        <a
                          href={member.socials.linkedin}
                          className="w-11 h-11 rounded-full bg-[#0066ff] text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                        >
                          <FaLinkedin className="w-5 h-5" />
                        </a>
                        <a
                          href={member.socials.twitter}
                          className="w-11 h-11 rounded-full bg-[#0066ff] text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                        >
                          <FaXTwitter className="w-5 h-5" />
                        </a>
                        <a
                          href={member.socials.email}
                          className="w-11 h-11 rounded-full bg-[#f0f7ff] text-[#0066ff] flex items-center justify-center hover:bg-[#e0efff] transition-colors"
                        >
                          <Mail className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
