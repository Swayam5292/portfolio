import { useGitHubRepos } from "../../hooks/use-github-repos";
import { TiltCard } from "../ui/tilt-card";
import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../ui/scroll-reveal";
import { motion } from "framer-motion";
import { Github, ExternalLink, Star, ArrowRight, Loader2 } from "lucide-react";
import { Link } from "wouter";

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

export function FeaturedProjects() {
  const { data: repos, isLoading } = useGitHubRepos("Swayam5292");
  const featured = repos?.slice(0, 3);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Section background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="blur">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14 gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-3">
                <TextReveal text="Featured Projects" className="text-white" />
              </h2>
              <motion.div
                className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
              />
              <p className="mt-4 text-muted-foreground max-w-md">
                Live from GitHub · Hover to interact
              </p>
            </div>
            <Link
              href="/projects"
              className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors font-medium group shrink-0"
            >
              View all projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-cyan-400" size={40} />
          </div>
        )}

        <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerDelay={0.12}>
          {featured?.map((repo) => (
            <StaggerItem key={repo.id} direction="up">
              <TiltCard>
                <div className="glass-card p-6 rounded-2xl h-full flex flex-col group relative overflow-hidden">
                  {/* Hover gradient */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "linear-gradient(135deg, rgba(34,211,238,0.08), rgba(168,85,247,0.08))" }}
                  />

                  {/* Top bar */}
                  <div className="flex justify-between items-start mb-5 relative z-10">
                    <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 text-cyan-400">
                      <Github size={22} />
                    </div>
                    <div className="flex gap-2">
                      {repo.homepage && (
                        <a href={repo.homepage} target="_blank" rel="noreferrer"
                           className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-cyan-400 transition-colors">
                          <ExternalLink size={16} />
                        </a>
                      )}
                      <a href={repo.html_url} target="_blank" rel="noreferrer"
                         className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-cyan-400 transition-colors">
                        <Github size={16} />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 relative z-10 group-hover:text-cyan-300 transition-colors line-clamp-1">
                    {repo.name}
                  </h3>
                  <p className="text-muted-foreground text-sm flex-grow mb-5 relative z-10 line-clamp-3 leading-relaxed">
                    {repo.description || "Personal project — no description yet."}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto relative z-10 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-1.5">
                      {repo.language && (
                        <>
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: langColors[repo.language] ?? "#94a3b8" }}
                          />
                          <span>{repo.language}</span>
                        </>
                      )}
                    </div>
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-white/20 glass hover:bg-white/10 text-white font-medium transition-all hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] group"
            >
              See all GitHub projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
