import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";

export default function DisclaimerPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title={site.disclaimerPage.pageBanner.title}
        breadcrumbs={site.disclaimerPage.pageBanner.breadcrumbs}
      />
      <TermsSection dataKey="disclaimerPage" />
    </div>
  );
}
