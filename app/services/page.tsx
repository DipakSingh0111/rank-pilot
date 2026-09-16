import PageBanner from "../components/common/PageBanner";
import ServicesGrid from "../components/ServicesGrid";
import CtaBanner from "../components/CtaBanner";

export default function ServicesPage() {
  return (
    <div>
      <PageBanner
        title="Services"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <ServicesGrid />
    </div>
  );
}
