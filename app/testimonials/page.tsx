import PageBanner from "../components/common/PageBanner";
import TestimonialsGrid from "../components/TestimonialsGrid";

export default function TestimonialsPage() {
  return (
    <div>
      <PageBanner
        title="Testimonials"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testimonials" }]}
      />
      <TestimonialsGrid />
    </div>
  );
}
