import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import TestimonialsGrid from "../components/TestimonialsGrid";

export default function TestimonialsPage() {
  return (
    <div>
      <PageBanner
        title={site.testimonialsPage.pageBanner.title}
        breadcrumbs={site.testimonialsPage.pageBanner.breadcrumbs}
      />
      <TestimonialsGrid />
    </div>
  );
}
