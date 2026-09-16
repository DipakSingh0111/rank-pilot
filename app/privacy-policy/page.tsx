import PageBanner from "../components/common/PageBanner";
import TermsSection from "../components/TermsSection";

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <PageBanner
        title="Privacy Policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <TermsSection dataKey="privacyPolicyPage" />
    </div>
  );
}
