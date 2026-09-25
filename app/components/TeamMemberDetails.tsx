"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "@/data";
import {
  Mail,
  Check,
  GraduationCap,
  Award,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

interface TeamMemberDetailsProps {
  member: {
    name: string;
    role: string;
    description: string;
    image: string;
    socials: { linkedin: string; twitter: string; email: string };
    longDescription?: string[];
    quote?: string;
    experienceBadge?: { value: string; text: string };
    subtitle?: string;
    strengths?: { icon: string; label: string }[];
    coreExpertise?: string[];
    education?: { icon: string; degree: string; institution: string }[];
  };
}

const educationIconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Award,
};

const strengthIconSrc: Record<string, string> = {
  Users: "/images/icon-leadership.png",
  TrendingUp: "/images/icon-growth.png",
  Lightbulb: "/images/icon-innovation.png",
  Handshake: "/images/icon-handshake.png",
};

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-6 text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
      {children}
      <span className="mt-2 block h-[3px] w-10 rounded-full bg-[#0066FF]" />
    </h3>
  );
}

export default function TeamMemberDetails({ member }: TeamMemberDetailsProps) {
  const firstName = member.name.split(" ")[0];
  const badgeText = (member.experienceBadge?.text || "").replace(/\\n/g, "\n");

  return (
    <section className="relative w-full overflow-hidden bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1500px] site-pad space-y-14 md:space-y-16">
        {/* Top hero row (equal height) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-16">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full lg:col-span-5"
          >
            <div className="relative mx-auto h-full min-h-[480px] w-full max-w-[520px] overflow-hidden rounded-[28px] bg-[#e8f1ff] md:min-h-[560px] md:rounded-[32px] lg:max-w-none">
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[72%] rounded-t-[48%] bg-[#d7e8ff]"
              />
              <Image
                src={member.image}
                alt={member.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="relative z-10 object-cover object-top"
              />

              {member.experienceBadge && (
                <div className="absolute bottom-6 left-4 z-20 rounded-2xl bg-white px-5 py-4 shadow-[0_16px_40px_-12px_rgba(0,102,255,0.28)] md:bottom-8 md:left-6 md:px-6 md:py-5">
                  <p className="text-[32px] font-black leading-none text-[#0a192f] md:text-[36px]">
                    {member.experienceBadge.value}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-[12px] font-semibold leading-tight text-[#64748b] md:text-[13px]">
                    {badgeText}
                  </p>
                  <span className="mt-2 block h-[2px] w-8 rounded-full bg-[#0066FF]" />
                </div>
              )}
            </div>
          </motion.div>

          {/* Intro*/}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.08,
            }}
            className="flex h-full min-h-[480px] flex-col justify-between md:min-h-[560px] lg:col-span-7"
          >
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <span className="rounded-full bg-[#e8f1ff] px-4 py-1.5 text-[13px] font-bold text-[#0b4fd6]">
                  {member.role}
                </span>

                <div className="flex items-center gap-2.5">
                  <a
                    href={member.socials.linkedin}
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0066FF] text-white shadow-[0_8px_18px_-8px_rgba(0,102,255,0.55)] transition-all hover:scale-105 hover:bg-[#0052cc]"
                  >
                    <FaLinkedinIn className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={member.socials.twitter}
                    aria-label="X / Twitter"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0066FF] text-white shadow-[0_8px_18px_-8px_rgba(0,102,255,0.55)] transition-all hover:scale-105 hover:bg-[#0052cc]"
                  >
                    <FaXTwitter className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={member.socials.email}
                    aria-label="Email"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cfe0ff] bg-white text-[#0066FF] shadow-sm transition-all hover:scale-105 hover:border-[#0066FF] hover:bg-[#f0f7ff]"
                  >
                    <Mail className="h-5 w-5" strokeWidth={2.25} />
                  </a>
                </div>
              </div>

              <h1 className="text-[40px] font-extrabold leading-tight tracking-tight text-[#0a192f] md:text-[48px] xl:text-[52px]">
                {member.name}
              </h1>
              <p className="mt-2 text-[18px] font-semibold text-[#0a192f] md:text-[20px]">
                {member.subtitle}
              </p>

              <div className="my-6 h-px w-full bg-[#e8eef5]" />

              <p className="max-w-2xl text-[15px] font-medium leading-[1.75] text-[#475569] md:text-[16px]">
                {member.description}
              </p>
            </div>

            {member.strengths && member.strengths.length > 0 && (
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#e8eef5] pt-8 sm:grid-cols-4 md:mt-10 md:gap-4 lg:gap-6">
                {member.strengths.map((strength) => {
                  const iconSrc =
                    strengthIconSrc[strength.icon] ||
                    strengthIconSrc.Users;
                  const [line1, ...rest] = strength.label.split(" ");
                  const line2 = rest.join(" ");
                  return (
                    <div
                      key={strength.label}
                      className="flex flex-col items-start gap-3"
                    >
                      <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#eef4ff]">
                        <Image
                          src={iconSrc}
                          alt={strength.label}
                          width={36}
                          height={36}
                          className="h-9 w-9 object-contain"
                        />
                      </div>
                      <span className="text-[14px] font-bold leading-[1.25] text-[#0a192f]">
                        {line1}
                        {line2 ? (
                          <>
                            <br />
                            {line2}
                          </>
                        ) : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>

        {/* Bottom equal cards*/}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
          {/* About card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col rounded-[24px] border border-[#e8eef5] bg-[#f8fbff] p-7 md:p-9"
          >
            <SectionHeading>
              {site.teamPage?.memberDetailsLabels?.aboutPrefix || "About"}{" "}
              {firstName}
            </SectionHeading>

            <div className="space-y-4">
              {member.longDescription?.map((para) => (
                <p
                  key={para.slice(0, 24)}
                  className="text-[15px] font-medium leading-relaxed text-[#64748b]"
                >
                  {para}
                </p>
              ))}
            </div>

            {member.quote && (
              <div className="mt-auto pt-8">
                <span className="block text-[56px] font-serif leading-none text-[#93c5fd]">
                  &ldquo;
                </span>
                <p className="-mt-4 text-[16px] font-medium italic leading-relaxed text-[#475569] md:text-[17px]">
                  {member.quote}
                </p>
                <p className="mt-4 text-[15px] font-bold text-[#0066FF]">
                  — {member.name}
                </p>
              </div>
            )}
          </motion.div>

          {/* Expertise + Education card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.08,
            }}
            className="flex h-full flex-col rounded-[24px] border border-[#e8eef5] bg-[#f8fbff] p-7 md:p-9"
          >
            <SectionHeading>
              {site.teamPage?.memberDetailsLabels?.coreExpertiseTitle ||
                "Core Expertise"}
            </SectionHeading>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {member.coreExpertise?.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-full border border-[#dbe7ff] bg-white px-3.5 py-2.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0066FF] text-white shadow-[0_6px_14px_-6px_rgba(0,102,255,0.7)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-[13px] font-semibold text-[#0f172a]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <SectionHeading>
                {site.teamPage?.memberDetailsLabels?.educationTitle ||
                  "Education & Certifications"}
              </SectionHeading>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {member.education?.map((edu) => {
                  const EduIcon = educationIconMap[edu.icon] || GraduationCap;
                  return (
                    <div key={edu.degree} className="flex items-start gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f0f7ff] text-[#0066FF] ring-1 ring-[#dbeafe]">
                        <EduIcon className="h-6 w-6" strokeWidth={2.25} />
                      </div>
                      <div className="pt-0.5">
                        <h4 className="text-[15px] font-bold text-[#0a192f]">
                          {edu.degree}
                        </h4>
                        <p className="mt-0.5 text-[13px] font-medium text-[#64748b]">
                          {edu.institution}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
