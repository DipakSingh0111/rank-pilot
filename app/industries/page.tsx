import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import IndustriesGrid from "../components/IndustriesGrid";

export default function IndustriesPage() {
  return (
    <div>
      <PageBanner
        title={site.industriesPage.pageBanner.title}
        breadcrumbs={site.industriesPage.pageBanner.breadcrumbs}
      />
      <IndustriesGrid />
    </div>
  );
}
