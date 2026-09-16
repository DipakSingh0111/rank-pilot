import PageBanner from "../components/common/PageBanner";
import SitemapSection from "../components/SitemapSection";

export default function SitemapPage() {
  return (
    <div>
      <PageBanner
        title="Sitemap"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
      />
      <SitemapSection />
    </div>
  );
}
