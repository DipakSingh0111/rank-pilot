import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import ServicesGrid from "../components/ServicesGrid";
import CtaBanner from "../components/CtaBanner";

export default function ServicesPage() {
  return (
    <div>
      <PageBanner
        title={site.servicesPage.pageBanner.title}
        breadcrumbs={site.servicesPage.pageBanner.breadcrumbs}
      />
      <ServicesGrid />
    </div>
  );
}
