import PageBanner from "../components/common/PageBanner";
import VisionMission from "../components/VisionMission";
import ImpactStats from "../components/ImpactStats";

export default function VisionMissionPage() {
  return (
    <div>
      <PageBanner
        title="Vision & Mission"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Vision & Mission" },
        ]}
      />
      <VisionMission />
      <ImpactStats />
    </div>
  );
}
