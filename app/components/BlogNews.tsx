"use client";

import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import { site, SectionProps, BlogNewsData } from "@/data";
import Reveal from "./common/Reveal";

const iconMap: Record<string, React.ElementType> = {
  Calendar,
  User,
  ArrowRight,
};

type BlogItem = {
  id: number;
  image: string;
  date: string;
  author: string;
  title: string;
  description: string;
  link: string;
  category?: string;
};

type Category = {
  name: string;
  slug: string;
};

export default function BlogNews({
  category,
  showFilters = false,
  data,
  className,
}: {
  category?: string;
  showFilters?: boolean;
} & SectionProps<BlogNewsData> = {}) {
  const blogNews = data || site.blogNews;
  const blogDetails = site.blogDetails;

  const allBlogs = category
    ? blogNews.blogs.filter((b) => b.category === category)
    : blogNews.blogs;

  // Only show 3 blogs on the home page (when showFilters is false)
  const blogs = showFilters ? allBlogs : allBlogs.slice(0, 3);

  const activeCategoryName = blogDetails.categories.find(
    (c) => c.slug === category
  )?.name;

  return (
    <section className="relative w-full overflow-hidden bg-[#f8fbff] site-pad py-12 md:py-16">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:space-y-4">
          <div className="inline-block rounded-full bg-[#e8f3ff] px-4 py-1.5 text-[13px] font-bold text-[#0066ff]">
            {blogNews.badge}
          </div>

          <h2 className="text-4xl font-black leading-[1.1] tracking-tight text-[#0a192f] md:text-5xl lg:text-[46px]">
            {blogNews.headline.part1}{" "}
            <span className="text-[#0066ff]">
              {blogNews.headline.highlight}
            </span>
          </h2>

          <p className="pt-2 text-[15px] font-medium leading-relaxed text-slate-500">
            {activeCategoryName
              ? `Showing posts in “${activeCategoryName}”.`
              : blogNews.description}
          </p>

          {category && (
            <Link
              href="/blogs"
              className="inline-flex text-[14px] font-bold text-[#0066ff] hover:underline"
            >
              Clear filter
            </Link>
          )}
        </Reveal>

        {showFilters && (
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            <Link
              href="/blogs"
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                !category
                  ? "bg-[#0066ff] text-white"
                  : "bg-white text-[#475569] hover:text-[#0066ff]"
              }`}
            >
              All
            </Link>
            {blogDetails.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blogs?category=${cat.slug}`}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                  category === cat.slug
                    ? "bg-[#0066ff] text-white"
                    : "bg-white text-[#475569] hover:text-[#0066ff]"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        {blogs.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center">
            <p className="text-[15px] font-medium text-slate-500">
              No posts found in this category yet.
            </p>
            <Link
              href="/blogs"
              className="mt-4 inline-flex font-bold text-[#0066ff]"
            >
              View all blogs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 px-2 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, index) => (
              <Reveal key={blog.id} delay={index * 0.08} className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-slate-100 bg-white shadow-[0_8px_30px_-15px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)]">
                <div className="relative h-[240px] w-full overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-grow flex-col justify-between p-8 xl:p-10">
                  <div className="space-y-4">
                    <div className="mb-4 flex items-center gap-4 text-[13px] font-semibold text-[#64748b]">
                      <div className="flex items-center gap-2 text-[#0066ff]">
                        <Calendar className="h-4 w-4 stroke-[2.5]" />
                        <span className="text-[#64748b]">{blog.date}</span>
                      </div>
                      <span className="text-slate-200">|</span>
                      <div className="flex items-center gap-2 text-[#0066ff]">
                        <User className="h-4 w-4 stroke-[2.5]" />
                        <span className="text-[#64748b]">{blog.author}</span>
                      </div>
                    </div>

                    <h3 className="line-clamp-2 text-[19px] font-extrabold leading-snug text-[#0a192f] transition-colors group-hover:text-[#0066ff]">
                      {blog.title}
                    </h3>

                    <p className="line-clamp-3 text-[14px] font-medium leading-relaxed text-slate-500">
                      {blog.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-6">
                    <Link
                      href={blog.link}
                      className="group/link inline-flex items-center gap-2 text-[14px] font-bold text-[#0066ff] transition-all hover:text-blue-700"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
