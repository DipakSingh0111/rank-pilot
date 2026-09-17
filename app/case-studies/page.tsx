import PageBanner from "../components/common/PageBanner";
import CaseStudiesGrid from "../components/CaseStudiesGrid";

export default function CaseStudiesPage() {
  return (
    <div>
      <PageBanner
        title="Case Studies"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies" },
        ]}
      />
      <CaseStudiesGrid />
    </div>
  );
}
