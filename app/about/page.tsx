import { site } from "@/data";
import AboutSection from "../components/AboutSection";
import ImpactStats from "../components/ImpactStats";
import WhyChooseUs from "../components/WhyChooseUs";
import PageBanner from "../components/common/PageBanner";

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        title={site.aboutUs.pageBanner.title}
        breadcrumbs={site.aboutUs.pageBanner.breadcrumbs}
      />
      <AboutSection showCTA={false} />
      <ImpactStats />
      <WhyChooseUs />
    </div>
  );
}
