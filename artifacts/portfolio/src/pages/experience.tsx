import { PageLayout } from "../components/layout/page-layout";
import { Experience } from "../components/sections/experience";
import { Certifications } from "../components/sections/certifications";

export default function ExperiencePage() {
  return (
    <PageLayout>
      <div className="pt-24">
        <Experience />
        <Certifications />
      </div>
    </PageLayout>
  );
}
