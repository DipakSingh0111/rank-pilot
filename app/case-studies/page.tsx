import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import CaseStudiesGrid from "../components/CaseStudiesGrid";

export default function CaseStudiesPage() {
  return (
    <div>
      <PageBanner
        title={site.caseStudiesPage.pageBanner.title}
        breadcrumbs={site.caseStudiesPage.pageBanner.breadcrumbs}
      />
      <CaseStudiesGrid />
    </div>
  );
}
