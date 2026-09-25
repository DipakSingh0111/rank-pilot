import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";

export default function CookiePolicyPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title={site.cookiePolicyPage.pageBanner.title}
        breadcrumbs={site.cookiePolicyPage.pageBanner.breadcrumbs}
      />
      <TermsSection dataKey="cookiePolicyPage" />
    </div>
  );
}
