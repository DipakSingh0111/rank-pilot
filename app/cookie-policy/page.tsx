import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";

export default function CookiePolicyPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title="Cookie Policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]}
      />
      <TermsSection dataKey="cookiePolicyPage" />
    </div>
  );
}
