"use client";

import { useMemo, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import data from "../../data/data.json";

type Strategy = {
  number: string;
  title: string;
  description: string;
};

type Blog = {
  id: number;
  title: string;
  image: string;
  link: string;
  category?: string;
  detailedContent: {
    heroImage?: string;
    introduction: string;
    whyItMatters: string;
    quote: string;
    strategies: Strategy[];
    conclusion: string;
  };
};

type Category = {
  name: string;
  slug: string;
  count: number;
};

type RecentPost = {
  title: string;
  date: string;
  image: string;
  link: string;
};

const categoryCopy: Record<
  string,
  {
    whyTitle: string;
    strategiesTitle: string;
    introPrefix: string;
  }
> = {
  "digital-marketing": {
    whyTitle: "Why Digital Marketing Matters in 2026",
    strategiesTitle: "Key Digital Marketing Strategies for 2026",
    introPrefix: "",
  },
  seo: {
    whyTitle: "Why SEO Matters in 2026",
    strategiesTitle: "Key SEO Strategies for 2026",
    introPrefix:
      "Search visibility is one of the strongest growth drivers for modern brands. ",
  },
  "social-media": {
    whyTitle: "Why Social Media Marketing Matters in 2026",
    strategiesTitle: "Key Social Media Strategies for 2026",
    introPrefix:
      "Social platforms are where conversations, communities, and conversions happen. ",
  },
  "content-marketing": {
    whyTitle: "Why Content Marketing Matters in 2026",
    strategiesTitle: "Key Content Marketing Strategies for 2026",
    introPrefix:
      "Useful content builds trust and keeps your brand top of mind. ",
  },
  "paid-advertising": {
    whyTitle: "Why Paid Advertising Matters in 2026",
    strategiesTitle: "Key Paid Advertising Strategies for 2026",
    introPrefix:
      "Paid media helps you reach the right audience faster with measurable ROI. ",
  },
  "email-marketing": {
    whyTitle: "Why Email Marketing Matters in 2026",
    strategiesTitle: "Key Email Marketing Strategies for 2026",
    introPrefix:
      "Email remains one of the highest-ROI channels for nurturing leads. ",
  },
  "analytics-data": {
    whyTitle: "Why Analytics & Data Matter in 2026",
    strategiesTitle: "Key Analytics Strategies for 2026",
    introPrefix:
      "Data-backed decisions help teams improve performance with clarity. ",
  },
  "marketing-strategy": {
    whyTitle: "Why Marketing Strategy Matters in 2026",
    strategiesTitle: "Key Marketing Strategy Frameworks for 2026",
    introPrefix:
      "A clear strategy connects your goals, channels, and growth plan. ",
  },
};

export default function BlogDetails({ blog }: { blog: Blog }) {
  const blogNews = data.categories.RankPilot.sections.BlogNews.variants.RankPilotBlogNews1;
  const blogDetails = data.categories.RankPilot.sections.BlogDetails.variants.RankPilotBlogDetails1;

  const [activeCategory, setActiveCategory] = useState(
    blog.category || "digital-marketing"
  );
  const [activeBlog, setActiveBlog] = useState(blog);
  const sectionRef = useRef<HTMLElement>(null);

  const blogsByCategory = useMemo(() => {
    const map = new Map<string, Blog>();
    blogNews.blogs.forEach((item) => {
      if (item.category && !map.has(item.category)) {
        map.set(item.category, item);
      }
    });
    return map;
  }, [blogNews.blogs]);

  const content = activeBlog.detailedContent;
  const copy =
    categoryCopy[activeCategory] || categoryCopy["digital-marketing"];
  const heroSrc = content.heroImage || activeBlog.image;

  const handleCategoryClick = (slug: string) => {
    if (slug === activeCategory) return;

    const catMeta = blogDetails.categories.find((c) => c.slug === slug);
    const label = catMeta?.name || "Digital Marketing";

    setActiveCategory(slug);

    const matched = blogsByCategory.get(slug);
    if (matched) {
      setActiveBlog(matched);
      return;
    }

    setActiveBlog({
      ...blog,
      id: blog.id + 1000,
      category: slug,
      title: `${label} Insights & Trends`,
      detailedContent: {
        ...blog.detailedContent,
        whyItMatters: blog.detailedContent.whyItMatters.replace(
          /digital marketing/gi,
          label
        ),
        quote: blog.detailedContent.quote.replace(/Digital marketing/gi, label),
        conclusion: blog.detailedContent.conclusion.replace(
          /Digital marketing/gi,
          label
        ),
      },
    });

    if (sectionRef.current) {
      const yOffset = -120; // Offset for fixed header
      const y = sectionRef.current.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-white py-14 md:py-20">
      <div className="site-pad mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
        <article className="space-y-10 lg:col-span-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-slate-100 md:rounded-[24px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroSrc}
              alt={activeBlog.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
              Introduction
            </h2>
            <p className="text-[15px] font-medium leading-relaxed text-[#64748b] md:text-[16px]">
              {copy.introPrefix}
              {content.introduction}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
              {copy.whyTitle}
            </h2>
            <p className="text-[15px] font-medium leading-relaxed text-[#64748b] md:text-[16px]">
              {content.whyItMatters}
            </p>
          </div>

          <blockquote className="flex items-start gap-4 rounded-2xl bg-[#eef5ff] px-6 py-7 md:gap-5 md:px-8 md:py-8">
            <span className="mt-1 shrink-0 text-[42px] font-serif leading-none text-[#0a192f] md:text-[52px]">
              &ldquo;
            </span>
            <p className="pt-2 text-[17px] font-semibold italic leading-relaxed text-[#0a192f] md:text-[19px]">
              {content.quote}
            </p>
          </blockquote>

          <div className="space-y-5">
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
              {copy.strategiesTitle}
            </h2>
            <p className="text-[15px] font-medium leading-relaxed text-[#64748b]">
              Here are some of the most effective strategies to focus on this
              year:
            </p>

            <div className="space-y-6 pt-2">
              {content.strategies?.map((strategy) => (
                <div
                  key={`${activeCategory}-${strategy.number}`}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8f1ff] text-[14px] font-extrabold text-[#0066FF]">
                    {strategy.number}
                  </div>
                  <div className="pt-1">
                    <h3 className="text-[16px] font-bold text-[#0a192f] md:text-[17px]">
                      {strategy.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-medium leading-relaxed text-[#64748b] md:text-[15px]">
                      {strategy.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#0a192f] md:text-[32px]">
              Conclusion
            </h2>
            <p className="text-[15px] font-medium leading-relaxed text-[#64748b] md:text-[16px]">
              {content.conclusion}
            </p>
          </div>
        </article>

        <aside className="space-y-8 lg:col-span-4">
          <div className="rounded-[20px] border border-[#e8eef5] bg-white p-6 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.12)] md:p-7">
            <h3 className="mb-5 text-[22px] font-extrabold text-[#0a192f]">
              Categories
            </h3>
            <ul className="space-y-1">
              {blogDetails.categories.map((cat) => {
                const isActive = cat.slug === activeCategory;
                return (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => handleCategoryClick(cat.slug)}
                      className={`flex w-full items-center justify-between gap-2 rounded-r-lg px-3 py-3 text-left text-[14px] font-semibold transition-colors ${
                        isActive
                          ? "border-l-[3px] border-[#0066FF] bg-[#eef5ff] text-[#0066FF]"
                          : "border-l-[3px] border-transparent text-[#475569] hover:bg-[#f8fbff] hover:text-[#0066FF]"
                      }`}
                    >
                      <span className="flex-1">
                        {cat.name}{" "}
                        <span
                          className={
                            isActive ? "text-[#0066FF]" : "text-[#94a3b8]"
                          }
                        >
                          ({cat.count})
                        </span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 opacity-70" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-[20px] border border-[#e8eef5] bg-white p-6 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.12)] md:p-7">
            <h3 className="mb-5 text-[22px] font-extrabold text-[#0a192f]">
              Recent Posts
            </h3>
            <div className="space-y-5">
              {blogDetails.recentPosts.map((post) => (
                <Link
                  key={post.title}
                  href={post.link}
                  className="group flex items-start gap-3.5"
                >
                  <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <h4 className="line-clamp-2 text-[14px] font-bold leading-snug text-[#0a192f] transition-colors group-hover:text-[#0066FF]">
                      {post.title}
                    </h4>
                    <p className="mt-1.5 text-[12px] font-medium text-[#94a3b8]">
                      {post.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
