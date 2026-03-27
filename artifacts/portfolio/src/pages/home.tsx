import { PageLayout } from "../components/layout/page-layout";
import { Hero } from "../components/sections/hero";
import { About } from "../components/sections/about";
import { Skills } from "../components/sections/skills";
import { FeaturedProjects } from "../components/sections/featured-projects";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />

      <section className="py-24 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card max-w-xl mx-auto p-10 rounded-2xl flex flex-col items-center gap-6"
        >
          <Mail size={36} className="text-cyan-400" />
          <h2 className="text-3xl font-bold text-white">Let's Work Together</h2>
          <p className="text-white/60">Open to internships, collaborations, and interesting projects.</p>
          <Link href="/contact">
            <button className="btn-primary px-8 py-3 rounded-xl text-sm font-semibold">
              Get in Touch →
            </button>
          </Link>
        </motion.div>
      </section>
    </PageLayout>
  );
}
