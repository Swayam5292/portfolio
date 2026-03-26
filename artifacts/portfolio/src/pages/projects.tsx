import { useState } from "react";
import { PageLayout } from "../components/layout/page-layout";
import { TiltCard } from "../components/ui/tilt-card";
import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../components/ui/scroll-reveal";
import { useGitHubRepos } from "../hooks/use-github-repos";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Star, GitFork, Loader2, GitBranch, Calendar } from "lucide-react";

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

function ProjectCard({ repo, idx }: { repo: ReturnType<typeof useGitHubRepos>["data"] extends (infer T)[] | undefined ? T : never; idx: number }) {
  const updatedAt = new Date(repo.updated_at).toLocaleDateString("en-US", { month: "short", year: "numeric" });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: idx * 0.06 }}
    >
      <TiltCard>
        <div className="glass-card p-6 rounded-2xl h-full flex flex-col group relative overflow-hidden">
          {/* Hover gradient */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ background: "linear-gradient(135deg, rgba(34,211,238,0.08), rgba(168,85,247,0.08))" }}
          />

          {/* Language accent stripe */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
            style={{ background: langColors[repo.language ?? ""] ?? "rgba(148,163,184,0.3)" }}
          />

          {/* Header */}
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-cyan-400">
                <Github size={18} />
              </div>
              {repo.fork && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground border border-white/10 flex items-center gap-1">
                  <GitFork size={10} /> Fork
                </span>
              )}
            </div>
            <div className="flex gap-1.5">
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noreferrer"
                   className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-cyan-400 transition-colors" title="Live demo">
                  <ExternalLink size={14} />
                </a>
              )}
              <a href={repo.html_url} target="_blank" rel="noreferrer"
                 className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors" title="GitHub">
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Title & desc */}
          <h3 className="text-lg font-bold text-white mb-2 relative z-10 group-hover:text-cyan-300 transition-colors">
            {repo.name}
          </h3>
          <p className="text-muted-foreground text-sm flex-grow mb-5 relative z-10 leading-relaxed line-clamp-3">
            {repo.description || "Personal project — no description yet."}
          </p>

          {/* Tags from topics */}
          {repo.topics && repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4 relative z-10">
              {repo.topics.slice(0, 4).map((topic: string) => (
                <span key={topic} className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {topic}
                </span>
              ))}
            </div>
          )}

          {/* Footer stats */}
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto relative z-10 pt-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              {repo.language && (
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: langColors[repo.language] ?? "#94a3b8" }} />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1"><Star size={11} /> {repo.stargazers_count}</span>
              <span className="flex items-center gap-1"><GitFork size={11} /> {repo.forks_count}</span>
            </div>
            <span className="flex items-center gap-1"><Calendar size={11} /> {updatedAt}</span>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const { data: repos, isLoading, isError } = useGitHubRepos("Swayam5292");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState<"updated" | "stars">("updated");

  const languages = ["All", ...Array.from(new Set((repos ?? []).map(r => r.language).filter(Boolean) as string[]))];

  const filtered = (repos ?? [])
    .filter(r => filter === "All" || r.language === filter)
    .sort((a, b) => sort === "stars"
      ? b.stargazers_count - a.stargazers_count
      : new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );

  return (
    <PageLayout>
      <div className="pt-28 pb-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <ScrollReveal direction="blur">
            <div className="text-center mb-14">
              <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">github.com/Swayam5292</p>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-4">
                <TextReveal text="All Projects" className="text-white" />
              </h1>
              <motion.div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full mb-6"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3 }} />
              <p className="text-muted-foreground max-w-xl mx-auto">
                Every repo, fetched live from GitHub. Real code, real projects, no fluff.
              </p>
            </div>
          </ScrollReveal>

          {/* Controls */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
              {/* Language filter */}
              <div className="flex flex-wrap justify-center gap-2">
                {languages.map(lang => (
                  <motion.button
                    key={lang}
                    onClick={() => setFilter(lang)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      filter === lang
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_12px_rgba(34,211,238,0.25)]"
                        : "glass text-muted-foreground hover:text-white border border-white/10"
                    }`}
                  >
                    {lang}
                  </motion.button>
                ))}
              </div>
              {/* Sort */}
              <div className="flex gap-2 shrink-0">
                {(["updated", "stars"] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => setSort(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                      sort === s ? "bg-purple-500/20 text-purple-400 border border-purple-500/40" : "glass text-muted-foreground hover:text-white border border-white/10"
                    }`}
                  >
                    {s === "updated" ? "Recently Updated" : "Most Stars"}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Loading */}
          {isLoading && (
            <div className="flex flex-col items-center gap-4 py-24 text-muted-foreground">
              <Loader2 className="animate-spin text-cyan-400" size={48} />
              <p className="text-sm">Fetching from GitHub...</p>
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="text-center py-24">
              <GitBranch size={40} className="mx-auto mb-4 text-muted-foreground" />
              <p className="text-destructive font-medium">Failed to load repositories.</p>
              <p className="text-muted-foreground text-sm mt-2">Check your connection or try again.</p>
            </div>
          )}

          {/* Grid */}
          {!isLoading && !isError && (
            <>
              <AnimatePresence mode="popLayout">
                <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((repo, idx) => (
                    <ProjectCard key={repo.id} repo={repo} idx={idx} />
                  ))}
                </motion.div>
              </AnimatePresence>

              {filtered.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 text-muted-foreground">
                  <Github size={40} className="mx-auto mb-4 opacity-30" />
                  <p>No repos found for this filter.</p>
                </motion.div>
              )}

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                className="mt-10 text-center text-sm text-muted-foreground">
                Showing {filtered.length} of {repos?.length ?? 0} public repositories
              </motion.div>
            </>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
