import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import BlogDetails from "../../components/BlogDetails";
import data from "../../../data/data.json";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const fullPath = `/blog/${resolvedParams.slug}`;
  const blog = data.categories.RankPilot.sections.BlogNews.variants.RankPilotBlogNews1.blogs.find(
    (b) => b.link === fullPath
  );

  if (!blog) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blogs", href: "/blogs" },
    { label: "Blogs Detail" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <PageBanner title="Blogs Detail" breadcrumbs={breadcrumbs} />
      <BlogDetails blog={blog as never} />
    </main>
  );
}
