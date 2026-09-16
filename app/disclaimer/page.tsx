import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";

export default function DisclaimerPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title="Disclaimer"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
      />
      <TermsSection dataKey="disclaimerPage" />
    </div>
  );
}
