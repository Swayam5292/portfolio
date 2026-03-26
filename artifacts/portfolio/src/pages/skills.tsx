import { PageLayout } from "../components/layout/page-layout";
import { Skills } from "../components/sections/skills";
import { TechStack } from "../components/sections/tech-stack";

export default function SkillsPage() {
  return (
    <PageLayout>
      <div className="pt-24">
        <Skills />
        <TechStack />
      </div>
    </PageLayout>
  );
}
