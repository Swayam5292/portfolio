import { motion, useScroll } from "framer-motion";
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

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      
      <Navbar />
      
      <main>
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
