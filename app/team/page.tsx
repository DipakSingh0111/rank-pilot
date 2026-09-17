import PageBanner from "../components/common/PageBanner";
import TeamSection from "../components/TeamSection";
import data from "../../data/data.json";

export default function TeamPage() {
  const { header } = (data as any).teamPage;
  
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
