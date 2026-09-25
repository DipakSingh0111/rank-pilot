import { notFound } from "next/navigation";
import PageBanner from "../../components/common/PageBanner";
import CaseStudyDetails from "../../components/CaseStudyDetails";
import { site } from "@/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CaseStudyDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const items = site.caseStudiesPage.items as Array<{ slug: string; title: string; details?: unknown }>;

  const study = items.find((item) => item.slug === slug);

  if (!study || !study.details) {
    notFound();
  }

  return (
    <div>
      <PageBanner
        title={study.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: study.title },
        ]}
      />
      <CaseStudyDetails study={study as never} />
    </div>
  );
}
