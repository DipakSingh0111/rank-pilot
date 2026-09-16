import HeroBanner from "./components/HeroBanner";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import HowItWorks from "./components/HowItWorks";
import ImpactStats from "./components/ImpactStats";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import CtaBanner from "./components/CtaBanner";
import BlogNews from "./components/BlogNews";

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <AboutSection />
      <ServicesSection />
      <HowItWorks />
      <ImpactStats />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
      <BlogNews />
    </div>
  );
}
