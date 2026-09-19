"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { User, Mail, Phone, Building2, ChevronDown, PhoneCall, MapPin, Building, Clock, Navigation, Share2 } from "lucide-react";
import { FaLinkedin, FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site, SectionProps, ContactPageData } from "@/data";

const iconMap: any = {
  User, Mail, Phone, Building2, PhoneCall, MapPin, 
  Linkedin: FaLinkedin, Twitter: FaXTwitter, Facebook: FaFacebook, Instagram: FaInstagram, Youtube: FaYoutube, 
  Building, Clock, Navigation
};

export default function ContactSection({ data, className }: SectionProps<ContactPageData> = {}) {
  const contactPage = data || site.contactPage;
  const { form, info, map, office } = contactPage;

  return (
    <div className="w-full bg-[#f8fafc]">
      {/* 1. Form and Info Section */}
      <section className="relative w-full py-12 md:py-16 lg:py-20 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          
          {/* Left: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 lg:p-10 rounded-2xl shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100"
          >
            <h3 className="text-3xl font-black text-[#0a192f] mb-2">{form.title}</h3>
            <p className="text-slate-500 font-medium mb-8 text-[15px]">{form.description}</p>
            
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {form.fields.slice(0, 4).map((field: any, idx: number) => {
                  const FieldIcon = iconMap[field.icon] || User;
                  return (
                    <div key={idx} className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        <FieldIcon className="w-5 h-5 stroke-[2]" />
                      </div>
                      <input
                        type={field.type}
                        placeholder={field.label}
                        className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-[15px] text-slate-700 font-medium placeholder-slate-400 focus:outline-none focus:border-[#0066ff] focus:ring-4 focus:ring-[#0066ff]/10 transition-all"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="relative">
                <select defaultValue="" className="w-full pl-4 pr-10 py-3.5 bg-white border border-slate-200 rounded-xl text-[15px] text-slate-700 font-medium appearance-none focus:outline-none focus:border-[#0066ff] focus:ring-4 focus:ring-[#0066ff]/10 transition-all">
                  <option value="" disabled>{form.dropdown.label}</option>
                  {form.dropdown.options.map((opt: string, i: number) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <ChevronDown className="w-5 h-5 stroke-[2]" />
                </div>
              </div>

              <div className="relative">
                <textarea
                  rows={4}
                  placeholder="Your Message *"
                  className="w-full pl-4 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-[15px] text-slate-700 font-medium placeholder-slate-400 focus:outline-none focus:border-[#0066ff] focus:ring-4 focus:ring-[#0066ff]/10 transition-all resize-none"
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                <button type="submit" className="w-full sm:w-auto px-8 py-3.5 bg-[#0066ff] hover:bg-[#0052cc] text-white rounded-full font-bold text-[15px] transition-colors flex items-center justify-center gap-2">
                  {form.submitText} <span className="text-[18px]">→</span>
                </button>
                <span className="text-[13px] text-slate-500 font-medium">{form.submitNote}</span>
              </div>
            </form>
          </motion.div>

          {/* Right: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-[#0066ff]" />
              <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
                {info.subtitle}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0a192f] leading-[1.2] tracking-tight mb-6">
              {info.headline.part1} <span className="text-[#0066ff]">{info.headline.highlight}</span>
            </h2>

            <p className="text-slate-500 text-[15px] md:text-[16px] leading-[1.7] font-medium mb-10">
              {info.description}
            </p>

            <div className="space-y-6 mb-10">
              {info.items.map((item: any, idx: number) => {
                const ItemIcon = iconMap[item.icon] || PhoneCall;
                return (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-full bg-[#f0f7ff] flex items-center justify-center shrink-0">
                      <ItemIcon className="w-5 h-5 text-[#0066ff] stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-[#0a192f] mb-1">{item.title}</h4>
                      {item.details.map((detail: string, i: number) => (
                        <p key={i} className="text-[14px] text-slate-500 font-medium leading-relaxed">{detail}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Socials */}
            <div>
              <h4 className="text-[16px] font-extrabold text-[#0a192f] mb-4 flex items-center gap-2">
                <Share2 className="w-5 h-5 text-[#0066ff]" /> Follow Us
              </h4>
              <div className="flex flex-wrap gap-3">
                {info.socials.map((social: any, idx: number) => {
                  const SocialIcon = iconMap[social.icon] || FaLinkedin;
                  return (
                    <a key={idx} href={social.url} className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform hover:-translate-y-1 ${social.color}`}>
                      <SocialIcon className="w-4 h-4 fill-current stroke-[2]" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. Map Section */}
      <section className="relative w-full site-pad overflow-hidden pb-16">
        <div className="max-w-[1500px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative w-full h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-xl"
          >
            {/* Working Google Map */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1226768783473!2d77.3601859150824!3d28.625121382420843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5449fb2a9f1%3A0x6b4ebec2f4d1a58d!2sSector%2062%2C%20Noida%2C%20Uttar%20Pradesh%20201309!5e0!3m2!1sen!2sin!4v1689000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>

            {/* Floating Info Card */}
            <div className="absolute left-6 md:left-10 bottom-6 md:bottom-10 bg-white p-6 rounded-2xl shadow-2xl max-w-[300px]">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#0066ff] stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-[16px] font-extrabold text-[#0a192f] mb-1">{map.cardTitle}</h4>
                  <p className="text-[13px] text-slate-500 font-medium leading-relaxed whitespace-pre-line">
                    {map.address}
                  </p>
                </div>
              </div>
              <a href="#" className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0066ff] hover:text-[#0052cc]">
                {map.cta} <span>→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Visit Our Office Section */}
      <section className="relative w-full bg-white py-16 site-pad overflow-hidden">
        <div className="max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-[2px] bg-[#0066ff]" />
              <span className="text-[#0066ff] font-bold text-[13px] tracking-widest uppercase">
                {office.subtitle}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-4xl font-black text-[#0a192f] leading-[1.2] tracking-tight mb-4">
              {office.title}
            </h2>
            <p className="text-slate-500 text-[15px] leading-[1.7] font-medium">
              {office.description}
            </p>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {office.cards.map((card: any, idx: number) => {
              const CardIcon = iconMap[card.icon] || Building;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-[0_15px_30px_-15px_rgba(0,0,0,0.1)] transition-all flex flex-col h-full"
                >
                  <div className="w-12 h-12 rounded-full bg-[#f0f7ff] flex items-center justify-center shrink-0 mb-6">
                    <CardIcon className="w-6 h-6 text-[#0066ff] stroke-[2]" />
                  </div>
                  <h4 className="text-[17px] font-extrabold text-[#0a192f] mb-3">{card.title}</h4>
                  <div className="space-y-1 mb-6 flex-grow">
                    {card.details.map((line: string, i: number) => (
                      <p key={i} className="text-[14px] text-slate-500 font-medium">{line}</p>
                    ))}
                  </div>
                  {card.link && (
                    <a href="#" className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0066ff] hover:text-[#0052cc] mt-auto">
                      {card.link} <span>→</span>
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
