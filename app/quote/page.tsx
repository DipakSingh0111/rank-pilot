import PageBanner from "../components/common/PageBanner";
import QuoteSection from "../components/QuoteSection";

export default function QuotePage() {
  return (
    <div>
      <PageBanner
        title="Get a Quote"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Get a Quote" }]}
      />
      <QuoteSection />
    </div>
  );
}
