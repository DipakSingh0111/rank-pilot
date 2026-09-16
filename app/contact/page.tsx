import PageBanner from "../components/common/PageBanner";
import ContactSection from "../components/ContactSection";

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <ContactSection />
    </div>
  );
}
