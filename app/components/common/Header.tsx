"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import data from "../../../data/data.json";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { header } = data;

  return (
    <header className="w-full border-b border-[#e8eef5] bg-white">
      <div className="mx-auto flex h-[84px] max-w-[1400px] items-center justify-between px-4 pl-14 md:h-[92px] md:px-12 md:pl-24 lg:px-16 lg:pl-28 xl:px-20 xl:pl-32">
        {/* Logo + Nav */}
        <div className="flex min-w-0 items-center gap-5 lg:gap-7 xl:gap-8">
          <Link href="/" className="shrink-0 -ml-2 md:-ml-3 lg:-ml-4">
            <Image
              src={header.logo.src}
              alt={header.logo.alt}
              width={header.logo.width}
              height={header.logo.height}
              priority
              className="h-[58px] w-auto object-contain object-left md:h-[64px] lg:h-[68px]"
            />
          </Link>

          <div
            aria-hidden
            className="hidden h-10 w-px shrink-0 bg-[#d8e0ea] lg:block"
          />

          <nav className="hidden items-center gap-6 text-[15px] font-medium text-[#0f1c2e] xl:gap-8 lg:flex">
            {header.navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 py-2 transition-colors hover:text-[#0066FF]"
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                  </button>

                  {activeDropdown === link.label && link.subLinks && (
                    <div className="absolute top-full left-0 z-50 w-56 rounded-xl border border-slate-100 bg-white py-2 text-[14px] font-semibold text-slate-700 shadow-xl">
                      {link.subLinks.map((item: { label: string; url: string }) => (
                        <Link
                          key={item.url}
                          href={item.url}
                          className="block px-4 py-2.5 hover:bg-blue-50 hover:text-[#0066FF]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.url}
                  href={link.url}
                  className={
                    link.active
                      ? "relative py-2 font-semibold text-[#0066FF] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:rounded-full after:bg-[#0066FF]"
                      : "py-2 transition-colors hover:text-[#0066FF]"
                  }
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
        </div>

        {/* CTA */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <div aria-hidden className="h-10 w-px shrink-0 bg-[#d8e0ea]" />

          <Link
            href={header.cta.url}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0052FF] to-[#00B4FF] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,102,255,0.45)] transition-all duration-300 hover:from-[#0046e0] hover:to-[#0099e0]"
          >
            <span>{header.cta.label}</span>
            <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-[#0f1c2e] lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="flex flex-col gap-1 border-t border-slate-100 bg-white px-6 py-4 text-[15px] font-semibold text-[#0f1c2e] lg:hidden">
          {header.navLinks.map((link) => (
            <div key={link.label}>
              <Link
                href={link.url}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-2 py-2.5 ${
                  link.active ? "text-[#0066FF]" : "hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
              {link.subLinks && (
                <div className="flex flex-col pl-4 pb-1">
                  {link.subLinks.map((sub: { label: string; url: string }) => (
                    <Link
                      key={sub.url}
                      href={sub.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-lg px-2 py-2 text-[14px] font-medium text-slate-600 hover:text-[#0066FF]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            href={header.cta.url}
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0052FF] to-[#00B4FF] py-3.5 text-white"
          >
            <span>{header.cta.label}</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      )}
    </header>
  );
}
