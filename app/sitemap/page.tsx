import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import SitemapSection from "../components/SitemapSection";

export default function SitemapPage() {
  return (
    <div>
      <PageBanner
        title={site.sitemapPage.pageBanner.title}
        breadcrumbs={site.sitemapPage.pageBanner.breadcrumbs}
      />
      <SitemapSection />
    </div>
  );
}
