import PageBanner from "../components/common/PageBanner";
import ProjectsGrid from "../components/ProjectsGrid";

export default function ProjectsPage() {
  return (
    <div>
      <PageBanner
        title="Projects"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <ProjectsGrid />
    </div>
  );
}
