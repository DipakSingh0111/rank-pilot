import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import PricingGrid from "../components/PricingGrid";

export default function PricingPage() {
  return (
    <div>
      <PageBanner
        title={site.pricingPage.pageBanner.title}
        breadcrumbs={site.pricingPage.pageBanner.breadcrumbs}
      />
      <PricingGrid />
    </div>
  );
}
