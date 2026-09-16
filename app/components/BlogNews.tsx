"use client";

import React from "react";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import data from "../../data/data.json";

export default function BlogNews() {
  const { blogNews } = data;
  const blogs = blogNews.blogs;

  return (
    <section className="relative w-full bg-[#f8fbff] py-12 md:py-16 px-6 md:px-12 xl:px-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
          {/* Pill Badge */}
          <div className="inline-block px-4 py-1.5 bg-[#e8f3ff] text-[#0066ff] rounded-full text-[13px] font-bold">
            {blogNews.badge}
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-[46px] font-black text-[#0a192f] tracking-tight leading-[1.1]">
            {blogNews.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {blogNews.headline.highlight}
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-slate-500 text-[15px] leading-relaxed font-medium pt-2">
            {blogNews.description}
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image Section */}
              <div className="relative w-full h-[240px] overflow-hidden bg-slate-100">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </div>

              {/* Card Body */}
              <div className="p-8 xl:p-10 flex flex-col justify-between flex-grow">
                <div className="space-y-4">
                  {/* Meta Details (Date & Author) */}
                  <div className="flex items-center gap-4 text-[13px] font-semibold text-[#64748b] mb-4">
                    <div className="flex items-center gap-2 text-[#0066ff]">
                      <Calendar className="w-4 h-4 stroke-[2.5]" />
                      <span className="text-[#64748b]">{blog.date}</span>
                    </div>
                    <span className="text-slate-200">|</span>
                    <div className="flex items-center gap-2 text-[#0066ff]">
                      <User className="w-4 h-4 stroke-[2.5]" />
                      <span className="text-[#64748b]">{blog.author}</span>
                    </div>
                  </div>

                  {/* Blog Title */}
                  <h3 className="text-[19px] font-extrabold text-[#0a192f] leading-snug group-hover:text-[#0066ff] transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 font-medium text-[14px] leading-relaxed line-clamp-3">
                    {blog.description}
                  </p>
                </div>

                {/* Read More Link */}
                <div className="pt-6 mt-auto">
                  <Link
                    href={blog.link}
                    className="inline-flex items-center gap-2 text-[14px] font-bold text-[#0066ff] hover:text-blue-700 transition-all group/link"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
