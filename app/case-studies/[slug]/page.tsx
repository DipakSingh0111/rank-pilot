import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import CaseStudyDetails from "../../components/CaseStudyDetails";
import data from "../../../data/data.json";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CaseStudyDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const items = data.categories.RankPilot.sections.CaseStudiesPage.variants.RankPilotCaseStudiesPage1.items as Array<{ slug: string; details?: unknown }>;

  const study = items.find((item) => item.slug === slug);

  if (!study || !study.details) {
    notFound();
  }

  return (
    <div>
      <PageBanner
        title="Case Study Detail"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "Case Study Detail" },
        ]}
      />
      <CaseStudyDetails study={study as never} />
    </div>
  );
}
