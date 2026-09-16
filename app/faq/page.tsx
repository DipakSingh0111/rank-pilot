import PageBanner from "../components/common/PageBanner";
import FaqSection from "../components/FaqSection";

export default function FaqPage() {
  return (
    <div>
      <PageBanner
        title="FAQS"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQS" }]}
      />
      <FaqSection />
    </div>
  );
}
