import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import ClientsSection from "../components/ClientsSection";

export default function ClientsPage() {
  return (
    <div>
      <PageBanner
        title={site.clientsPage.pageBanner.title}
        breadcrumbs={site.clientsPage.pageBanner.breadcrumbs}
      />
      <ClientsSection />
    </div>
  );
}
