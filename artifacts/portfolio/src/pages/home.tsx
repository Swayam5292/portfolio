import { PageLayout } from "../components/layout/page-layout";
import { Hero } from "../components/sections/hero";
import { About } from "../components/sections/about";
import { Skills } from "../components/sections/skills";
import { FeaturedProjects } from "../components/sections/featured-projects";
import { Contact } from "../components/sections/contact";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Contact />
    </PageLayout>
  );
}
