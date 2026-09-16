import PageBanner from "../components/common/PageBanner";
import PricingGrid from "../components/PricingGrid";
import CtaBanner from "../components/CtaBanner";

export default function PricingPage() {
  return (
    <div>
      <PageBanner
        title="Pricing Plans"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      />
      <PricingGrid />
      <CtaBanner />
    </div>
  );
}
