import { site } from "@/data";
import PageBanner from "../components/common/PageBanner";
import ProjectsGrid from "../components/ProjectsGrid";

export default function ProjectsPage() {
  return (
    <div>
      <PageBanner
        title={site.projectsPage.pageBanner.title}
        breadcrumbs={site.projectsPage.pageBanner.breadcrumbs}
      />
      <ProjectsGrid />
    </div>
  );
}
