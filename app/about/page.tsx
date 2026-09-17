import AboutSection from "../components/AboutSection";
import ImpactStats from "../components/ImpactStats";
import WhyChooseUs from "../components/WhyChooseUs";
import PageBanner from "../components/common/PageBanner";

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        title="About Us"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />
      <AboutSection showCTA={false} />
      <ImpactStats />
      <WhyChooseUs />
    </div>
  );
}
