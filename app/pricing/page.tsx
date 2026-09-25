import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import PricingGrid from "../components/PricingGrid";
import CtaBanner from "../components/CtaBanner";

export default function PricingPage() {
  return (
    <div>
      <PageBanner
        title={site.pricingPage.pageBanner.title}
        breadcrumbs={site.pricingPage.pageBanner.breadcrumbs}
      />
      <PricingGrid />
      <CtaBanner />
    </div>
  );
}
