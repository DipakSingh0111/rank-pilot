import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import IndustryDetails from "../../components/IndustryDetails";
import { site } from "@/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function IndustryDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const items = site.industriesPage.items;

  const industry = items.find((item) => item.slug === slug);

  if (!industry || !industry.details) {
    notFound();
  }

  return (
    <div>
      <PageBanner
        title="Industry Detail"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: "Industry Detail" },
        ]}
      />
      <IndustryDetails industry={industry as never} />
    </div>
  );
}
