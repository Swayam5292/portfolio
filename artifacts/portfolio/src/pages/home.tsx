import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { Hero } from "../components/sections/hero";
import { About } from "../components/sections/about";
import { Skills } from "../components/sections/skills";
import { Projects } from "../components/sections/projects";
import { Experience } from "../components/sections/experience";
import { Certifications } from "../components/sections/certifications";
import { TechStack } from "../components/sections/tech-stack";
import { Contact } from "../components/sections/contact";
import { ScrollProgressBar, FloatingOrb } from "../components/ui/scroll-reveal";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Glowing scroll progress bar */}
      <ScrollProgressBar />

      {/* Global ambient orbs that parallax on scroll */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <FloatingOrb color="rgba(34,211,238,0.18)" size={600} style={{ top: "10%", left: "-10%" }} />
        <FloatingOrb color="rgba(168,85,247,0.15)" size={500} style={{ top: "50%", right: "-15%" }} />
        <FloatingOrb color="rgba(59,130,246,0.12)" size={400} style={{ bottom: "20%", left: "30%" }} />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
