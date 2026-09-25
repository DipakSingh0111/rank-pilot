import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import FaqSection from "../components/FaqSection";

export default function FaqPage() {
  return (
    <div>
      <PageBanner
        title={site.faqPage.pageBanner.title}
        breadcrumbs={site.faqPage.pageBanner.breadcrumbs}
      />
      <FaqSection />
    </div>
  );
}
