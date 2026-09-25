import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import VisionMission from "../components/VisionMission";
import ImpactStats from "../components/ImpactStats";

export default function VisionMissionPage() {
  return (
    <div>
      <PageBanner
        title={site.visionMission.pageBanner.title}
        breadcrumbs={site.visionMission.pageBanner.breadcrumbs}
      />
      <VisionMission />
      <ImpactStats />
    </div>
  );
}
