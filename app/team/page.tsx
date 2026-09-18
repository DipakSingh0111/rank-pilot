import PageBanner from "../components/common/PageBanner";
import TeamSection from "../components/TeamSection";
import { site } from "@/data";

export default function TeamPage() {
  const { header } = site.teamPage;
  
  return (
    <main className="min-h-screen bg-white">
      <PageBanner 
        title={header.title}
        breadcrumbs={header.breadcrumbs}
      />
      <TeamSection />
    </main>
  );
}
