import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title={site.privacyPolicyPage.pageBanner.title}
        breadcrumbs={site.privacyPolicyPage.pageBanner.breadcrumbs}
      />
      <TermsSection dataKey="privacyPolicyPage" />
    </div>
  );
}
