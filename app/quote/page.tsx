import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import QuoteSection from "../components/QuoteSection";

export default function QuotePage() {
  return (
    <div>
      <PageBanner
        title={site.getQuotePage.pageBanner.title}
        breadcrumbs={site.getQuotePage.pageBanner.breadcrumbs}
      />
      <QuoteSection />
    </div>
  );
}
