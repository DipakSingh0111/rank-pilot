import PageBanner from "../components/common/PageBanner";
import TeamSection from "../components/TeamSection";
import data from "../../data/data.json";

export default function TeamPage() {
  const { header } = data.categories.RankPilot.sections.TeamPage.variants.RankPilotTeamPage1;
  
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
