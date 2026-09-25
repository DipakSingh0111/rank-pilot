import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import ContactSection from "../components/ContactSection";

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        title={site.contactPage.pageBanner.title}
        breadcrumbs={site.contactPage.pageBanner.breadcrumbs}
      />
      <ContactSection />
    </div>
  );
}
