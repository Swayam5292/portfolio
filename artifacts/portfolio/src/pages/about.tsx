import { PageLayout } from "../components/layout/page-layout";
import { About } from "../components/sections/about";

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-24">
        <About />
      </div>
    </PageLayout>
  );
}
