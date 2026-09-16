import PageBanner from "../components/common/PageBanner";
import CtaBanner from "../components/CtaBanner";
import WhyChooseUs from "../components/WhyChooseUs";

export default function WhyChooseUsPage() {
  return (
    <div>
      <PageBanner
        title="Why Choose Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Why Choose Us" }]}
      />
      <WhyChooseUs />
      <CtaBanner />
    </div>
  );
}
