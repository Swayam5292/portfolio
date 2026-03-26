import { useState } from "react";
import { ScrollReveal } from "../ui/scroll-reveal";
import { TiltCard } from "../ui/tilt-card";
import { useGitHubRepos } from "../../hooks/use-github-repos";
import { Github, ExternalLink, Star, GitFork, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Projects() {
  // Using octocat as placeholder as requested
  const { data: repos, isLoading, isError } = useGitHubRepos("Swayam5292");
  const [filter, setFilter] = useState<string>("All");

  const languages = ["All", ...Array.from(new Set(repos?.map(r => r.language).filter(Boolean)))];

  const filteredRepos = repos?.filter(repo => 
    filter === "All" ? true : repo.language === filter
  ).slice(0, 6); // Limit to top 6

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Featured <span className="text-blue-400">Projects</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"></div>
            <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
              A selection of my recent open-source work and personal experiments fetched live from GitHub.
            </p>
          </div>
        </ScrollReveal>

        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-cyan-400" size={48} />
          </div>
        )}

        {isError && (
          <div className="text-center py-20 text-destructive">
            <p>Failed to load projects from GitHub.</p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <ScrollReveal delay={0.2}>
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                {languages.map(lang => (
                  <button
                    key={lang}
                    onClick={() => setFilter(lang as string)}
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                      filter === lang 
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.3)]" 
                        : "glass text-muted-foreground hover:text-white"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </ScrollReveal>

            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredRepos?.map((repo, idx) => (
                  <ScrollReveal key={repo.id} delay={idx * 0.1}>
                    <TiltCard>
                      <div className="glass-card p-6 rounded-2xl h-full flex flex-col group relative overflow-hidden">
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-purple-600/0 group-hover:from-cyan-500/10 group-hover:to-purple-600/10 transition-colors duration-500"></div>
                        
                        <div className="flex justify-between items-start mb-4 relative z-10">
                          <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-cyan-400">
                            <Github size={24} />
                          </div>
                          <div className="flex items-center gap-3 text-muted-foreground">
                            {repo.homepage && (
                              <a href={repo.homepage} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
                                <ExternalLink size={20} />
                              </a>
                            )}
                            <a href={repo.html_url} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">
                              <Github size={20} />
                            </a>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 relative z-10 group-hover:text-cyan-400 transition-colors line-clamp-1">
                          {repo.name}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm flex-grow mb-6 relative z-10 line-clamp-3">
                          {repo.description || "No description provided for this repository."}
                        </p>

                        <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto relative z-10 pt-4 border-t border-white/10">
                          <div className="flex items-center gap-4">
                            {repo.language && (
                              <span className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                                {repo.language}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1"><Star size={14} /> {repo.stargazers_count}</span>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
