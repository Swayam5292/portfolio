import { PageLayout } from "../components/layout/page-layout";
import { Projects } from "../components/sections/projects";

export default function ProjectsPage() {
  return (
    <PageLayout>
      <div className="pt-24">
        <Projects />
      </div>
    </PageLayout>
  );
}
