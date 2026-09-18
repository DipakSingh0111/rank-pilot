import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import ServiceDetails from "../../components/ServiceDetails";
import CtaBanner from "../../components/CtaBanner";
import data from "../../../data/data.json";

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function ServiceDetailsPage({ params }: PageProps) {
  // Await the params object according to the latest Next.js conventions
  const { slug } = await params;
  const allServices = data.categories.RankPilot.sections.ServiceDetails.variants.RankPilotServiceDetails1 || {};
  const service = (allServices as any)[slug];

  if (!service) {
    notFound();
  }

  return (
    <div>
      <PageBanner
        title={service.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />
      <ServiceDetails slug={slug} />
    </div>
  );
}

export function generateStaticParams() {
  const allServices = data.categories.RankPilot.sections.ServiceDetails.variants.RankPilotServiceDetails1 || {};
  return Object.keys(allServices).map((slug) => ({
    slug,
  }));
}
