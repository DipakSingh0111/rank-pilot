"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  ShoppingBag,
  MapPin,
  Check,
  Search,
  Megaphone,
  FileText,
  TrendingUp,
  BarChart3,
  ShoppingCart,
  Users,
  LineChart,
  X,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

type CaseStudyDetailsData = {
  slug: string;
  category: string;
  image: string;
  title: string;
  details: {
    aboutLabel: string;
    aboutTitle: string;
    aboutDescription: string[];
    infoCards: { icon: string; label: string; value: string }[];
    challengeLabel: string;
    challengeTitle: string;
    challengeDescription: string;
    challenges: string[];
    solutionLabel: string;
    solutionTitle: string;
    solutions: { icon: string; title: string; description: string }[];
    resultsLabel: string;
    resultsTitle: string;
    resultStats: { icon: string; value: string; label: string }[];
    galleryLabel: string;
    galleryTitle: string;
    gallery: string[];
    feedbackLabel: string;
    feedbackTitle: string;
    feedback: string;
    client: { name: string; role: string; avatar: string };
  };
};

const iconMap: Record<string, LucideIcon> = {
  Building2,
  ShoppingBag,
  MapPin,
  Search,
  Megaphone,
  FileText,
  TrendingUp,
  BarChart3,
  ShoppingCart,
  Users,
  LineChart,
};

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="h-[2px] w-8 rounded-full bg-[#93c5fd]" />
      <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#60a5fa]">
        {children}
      </span>
    </div>
  );
}

export default function CaseStudyDetails({
  study,
}: {
  study: CaseStudyDetailsData;
}) {
  const d = study.details;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + d.gallery.length) % d.gallery.length
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % d.gallery.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, d.gallery.length]);

  return (
    <div className="bg-white">
      {/* About the client */}
      <section className="site-pad py-14 md:py-16">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-slate-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.image}
              alt={d.aboutTitle}
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionLabel>{d.aboutLabel}</SectionLabel>
            <h2 className="text-[30px] font-extrabold tracking-tight text-[#0a192f] md:text-[36px]">
              {d.aboutTitle}
            </h2>
            <div className="mt-4 space-y-4">
              {d.aboutDescription.map((para) => (
                <p
                  key={para.slice(0, 32)}
                  className="text-[15px] font-medium leading-relaxed text-[#64748b]"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {d.infoCards.map((card) => {
                const Icon = iconMap[card.icon] || Building2;
                return (
                  <div
                    key={card.label}
                    className="rounded-2xl bg-[#eef5ff] px-4 py-4"
                  >
                    <Icon className="mb-2 h-6 w-6 text-[#0066FF]" />
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">
                      {card.label}
                    </p>
                    <p className="mt-1 text-[14px] font-bold text-[#0a192f]">
                      {card.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="bg-[#f8fbff] site-pad py-10 pb-8 md:py-12 md:pb-8">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionLabel>{d.challengeLabel}</SectionLabel>
            <h2 className="text-[28px] font-extrabold text-[#0a192f] md:text-[32px]">
              {d.challengeTitle}
            </h2>
            <p className="mt-3 text-[15px] font-medium text-[#64748b]">
              {d.challengeDescription}
            </p>
            <ul className="mt-6 space-y-3.5">
              {d.challenges.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0066FF] text-white">
                    <Check className="h-5 w-5" strokeWidth={3} />
                  </span>
                  <span className="text-[15px] font-semibold text-[#0f172a]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
            <SectionLabel>{d.solutionLabel}</SectionLabel>
            <h2 className="text-[28px] font-extrabold text-[#0a192f] md:text-[32px]">
              {d.solutionTitle}
            </h2>
            <div className="mt-5 space-y-4">
              {d.solutions.map((item) => {
                const Icon = iconMap[item.icon] || Search;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-[#0066FF]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#0a192f]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] font-medium text-[#64748b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="bg-[#f4f8ff] site-pad pt-8 pb-12 md:pt-8 md:pb-14">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 md:mb-10">
            <div className="mb-2 flex items-center gap-3">
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#0066FF]">
                {d.resultsLabel}
              </span>
              <span className="h-[2px] w-10 rounded-full bg-[#93c5fd]" />
            </div>
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[34px]">
              {d.resultsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {d.resultStats.map((stat, index) => {
              const Icon = iconMap[stat.icon] || BarChart3;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="flex items-center gap-4 rounded-2xl bg-white px-5 py-5 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.12)]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#eaf2ff] text-[#0066FF]">
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[26px] font-extrabold leading-none text-[#0066FF] md:text-[28px]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium text-[#64748b]">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery + Feedback */}
      <section className="bg-[#f8fbff] site-pad py-14 md:py-16">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionLabel>{d.galleryLabel}</SectionLabel>
            <h2 className="mb-6 text-[28px] font-extrabold text-[#0a192f] md:text-[32px]">
              {d.galleryTitle}
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {d.gallery.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="aspect-square cursor-pointer overflow-hidden rounded-2xl bg-slate-100 transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
                  aria-label={`Open gallery image ${index + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Project gallery ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
            <SectionLabel>{d.feedbackLabel}</SectionLabel>
            <h2 className="mb-6 text-[28px] font-extrabold text-[#0a192f] md:text-[32px]">
              {d.feedbackTitle}
            </h2>

            <div className="rounded-[22px] border border-[#e8eef5] bg-white p-7 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.12)] md:p-8">
              <span className="block text-[56px] font-serif leading-none text-[#93c5fd]">
                &ldquo;
              </span>
              <p className="-mt-3 text-[16px] font-medium italic leading-relaxed text-[#475569]">
                {d.feedback}
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-[#eef2f7] pt-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.client.avatar}
                  alt={d.client.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="text-[15px] font-bold text-[#0a192f]">
                    {d.client.name}
                  </p>
                  <p className="text-[13px] font-medium text-[#64748b]">
                    {d.client.role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Project gallery"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 md:right-8 md:top-8"
            aria-label="Close gallery"
          >
            <X className="h-7 w-7" />
          </button>

          {d.gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + d.gallery.length) % d.gallery.length
                  );
                }}
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 md:left-8"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-7 w-7" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % d.gallery.length);
                }}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20 md:right-8"
                aria-label="Next image"
              >
                <ChevronRight className="h-7 w-7" />
              </button>
            </>
          )}

          <div
            className="relative max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={d.gallery[lightboxIndex]}
              alt={`Project gallery ${lightboxIndex + 1}`}
              className="mx-auto max-h-[85vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-sm font-medium text-white/70">
              {lightboxIndex + 1} / {d.gallery.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
