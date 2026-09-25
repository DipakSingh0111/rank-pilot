"use client";

import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
} from "lucide-react";
import { site, SectionProps, FooterData } from "@/data";

const FacebookIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialIconMap: Record<string, ReactNode> = {
  facebook: <FacebookIcon />,
  instagram: <InstagramIcon />,
  linkedin: <LinkedinIcon />,
  youtube: <YoutubeIcon />,
  twitter: <TwitterIcon />,
};

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-4 text-[16px] font-bold text-white">
      {children}
      <motion.span
        className="mt-2 block h-[3px] rounded-full bg-gradient-to-r from-[#0066FF] to-[#00B4FF]"
        initial={{ width: 0 }}
        whileInView={{ width: 36 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
      />
    </h3>
  );
}

function FooterLink({
  href,
  label,
  index,
}: {
  href: string;
  label: string;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.08 + index * 0.04 }}
    >
      <Link
        href={href}
        className="group flex items-center justify-between gap-3 py-0.5 text-[13px] text-[#9aa6b8] transition-colors duration-200 hover:text-[#3b9bff]"
      >
        <span>{label}</span>
        <ChevronRight
          size={14}
          className="shrink-0 text-[#4a5a72] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#3b9bff]"
        />
      </Link>
    </motion.li>
  );
}

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      delay: i * 0.1,
    },
  }),
};

export default function Footer({ data, className }: SectionProps<FooterData> = {}) {
  const footer = data || site.footer;
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const contactItems = [
    {
      icon: MapPin,
      content: (
        <span className="whitespace-pre-line leading-snug">
          {footer.getInTouch.address}
        </span>
      ),
    },
    {
      icon: Phone,
      content: (
        <a
          href={`tel:${footer.getInTouch.phone.replace(/\s+/g, "")}`}
          className="transition-colors hover:text-white"
        >
          {footer.getInTouch.phone}
        </a>
      ),
    },
    {
      icon: Mail,
      content: (
        <a
          href={`mailto:${footer.getInTouch.email}`}
          className="transition-colors hover:text-white"
        >
          {footer.getInTouch.email}
        </a>
      ),
    },
    {
      icon: Clock,
      content: <span>{footer.getInTouch.hours}</span>,
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#020b1f] site-pad pb-6 pt-12 text-sm text-slate-300 md:pb-8 md:pt-14">
      {/* Soft glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#0066FF]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-24 h-56 w-56 rounded-full bg-[#00B4FF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-10 sm:grid-cols-2 md:pb-12 lg:grid-cols-5 lg:gap-6 xl:gap-8">
          {/* Brand */}
          <motion.div
            className="col-span-2 space-y-4 lg:col-span-1"
            custom={0}
            variants={columnVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <Link href="/" className="inline-block">
              <Image
                src={footer.brand.logo.src}
                alt={footer.brand.logo.alt}
                width={footer.brand.logo.width}
                height={footer.brand.logo.height}
                className="h-[36px] w-auto object-contain object-left md:h-[40px] lg:h-[44px]"
                priority
                unoptimized
              />
            </Link>

            <p className="max-w-[260px] text-[13px] leading-relaxed text-[#8b98ab]">
              {footer.brand.description}
            </p>

            <div className="flex flex-nowrap items-center gap-2 pt-0.5">
              {footer.brand.socials.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1a2f55] bg-[#0b1c3d] text-[#3b9bff] transition-colors hover:border-[#0066FF] hover:bg-[#0066FF] hover:text-white"
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: 0.25 + idx * 0.06, duration: 0.35 }}
                  whileHover={reduceMotion ? undefined : { scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {socialIconMap[item.name.toLowerCase()] ?? <FacebookIcon />}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="col-span-1"
            custom={1}
            variants={columnVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2.5">
              {footer.quickLinks.map((item, idx) => (
                <FooterLink
                  key={item.url}
                  href={item.url}
                  label={item.label}
                  index={idx}
                />
              ))}
            </ul>
          </motion.div>

          {/* Our Services */}
          <motion.div
            className="col-span-1"
            custom={2}
            variants={columnVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <FooterHeading>Our Services</FooterHeading>
            <ul className="space-y-2.5">
              {footer.ourServices.map((item, idx) => (
                <FooterLink
                  key={item.url}
                  href={item.url}
                  label={item.label}
                  index={idx}
                />
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div
            className="col-span-1"
            custom={3}
            variants={columnVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <FooterHeading>Useful Links</FooterHeading>
            <ul className="space-y-2.5">
              {footer.usefulLinks.map((item, idx) => (
                <FooterLink
                  key={item.url}
                  href={item.url}
                  label={item.label}
                  index={idx}
                />
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="col-span-1"
            custom={4}
            variants={columnVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <FooterHeading>Get In Touch</FooterHeading>
            <ul className="space-y-3.5 text-[13px] text-[#9aa6b8]">
              {contactItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={idx}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.2 + idx * 0.08, duration: 0.4 }}
                  >
                    <motion.div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0052FF] to-[#00B4FF] text-white shadow-[0_6px_16px_-6px_rgba(0,102,255,0.65)]"
                      whileHover={reduceMotion ? undefined : { scale: 1.1 }}
                    >
                      <Icon size={15} />
                    </motion.div>
                    <div className="pt-1.5">{item.content}</div>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col items-center justify-between gap-4 border-t border-[#1a2a45] pt-5 text-[12px] text-[#8b98ab] md:flex-row"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div>{footer.bottom.copyright}</div>
          <div className="flex items-center gap-4">
            <span>
              {footer.bottom.tagline.text}{" "}
              <span className="font-semibold text-[#3b9bff]">
                {footer.bottom.tagline.highlight}
              </span>
            </span>

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0052FF] to-[#00B4FF] text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.7)]"
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.08, 1], y: [0, -2, 0] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
              }
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.94 }}
            >
              <ArrowUp size={18} strokeWidth={2.5} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
