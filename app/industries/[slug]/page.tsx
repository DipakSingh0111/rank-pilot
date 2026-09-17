import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import IndustryDetails from "../../components/IndustryDetails";
import data from "../../../data/data.json";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function IndustryDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const items = (
    data as {
      industriesPage: {
        items: Array<{ slug: string; title: string; details?: unknown }>;
      };
    }
  ).industriesPage.items;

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
