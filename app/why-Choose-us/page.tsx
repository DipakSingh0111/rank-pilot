import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import CtaBanner from "../components/CtaBanner";
import WhyChooseUs from "../components/WhyChooseUs";

export default function WhyChooseUsPage() {
  return (
    <div>
      <PageBanner
        title={site.whyChooseUs.pageBanner.title}
        breadcrumbs={site.whyChooseUs.pageBanner.breadcrumbs}
      />
      <WhyChooseUs />
      <CtaBanner />
    </div>
  );
}
