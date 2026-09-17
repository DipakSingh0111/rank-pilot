import PageBanner from "../components/common/PageBanner";
import BlogNews from "../components/BlogNews";

type PageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function BlogsPage({ searchParams }: PageProps) {
  const { category } = await searchParams;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blogs" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <PageBanner title="Blogs" breadcrumbs={breadcrumbs} />
      <BlogNews category={category} showFilters />
    </main>
  );
}
