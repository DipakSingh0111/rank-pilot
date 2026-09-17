import PageBanner from "../components/common/PageBanner";
import IndustriesGrid from "../components/IndustriesGrid";

export default function IndustriesPage() {
  return (
    <div>
      <PageBanner
        title="Industry We Serve"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industry We Serve" },
        ]}
      />
      <IndustriesGrid />
    </div>
  );
}
