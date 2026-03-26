import { PageLayout } from "../components/layout/page-layout";
import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../components/ui/scroll-reveal";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Languages",
    color: "from-cyan-400 to-blue-500",
    glow: "rgba(34,211,238,0.15)",
    tools: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", desc: "Primary language for data science & scripting", level: "Core" },
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", desc: "Low-level programming & systems fundamentals", level: "Learning" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", desc: "Web interactivity and frontend logic", level: "Learning" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", desc: "Type-safe JS — used in charm-my-ai project", level: "Exploring" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", desc: "Database queries & data analysis", level: "Learning" },
    ],
  },
  {
    title: "Data & AI Tools",
    color: "from-purple-400 to-pink-500",
    glow: "rgba(168,85,247,0.15)",
    tools: [
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", desc: "Data manipulation & analysis", level: "Learning" },
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", desc: "Numerical computing & arrays", level: "Learning" },
      { name: "Scikit-learn", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg", desc: "Machine learning basics & models", level: "Exploring" },
      { name: "Matplotlib", icon: "https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg", desc: "Data visualization & plotting", level: "Learning" },
    ],
  },
  {
    title: "Web & Dev Tools",
    color: "from-blue-400 to-emerald-500",
    glow: "rgba(59,130,246,0.15)",
    tools: [
      { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", desc: "Web structure & semantic markup", level: "Core" },
      { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", desc: "Styling & responsive layouts", level: "Learning" },
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", desc: "Version control & collaboration", level: "Learning" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", desc: "Open source & project hosting", level: "Core" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", desc: "Primary development environment", level: "Core" },
    ],
  },
];

const levelStyle: Record<string, string> = {
  Core:      "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  Learning:  "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30",
  Exploring: "bg-purple-500/15 text-purple-400 border border-purple-500/30",
};

export default function TechStackPage() {
  return (
    <PageLayout>
      <div className="pt-28 pb-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <ScrollReveal direction="blur">
            <div className="text-center mb-16">
              <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">What I Work With</p>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-4">
                <TextReveal text="Tech Stack" className="text-white" />
              </h1>
              <motion.div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full mb-6"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3 }} />
              <p className="text-muted-foreground max-w-xl mx-auto">
                Tools and technologies I'm actively learning and building with.
              </p>
            </div>
          </ScrollReveal>

          {/* Legend */}
          <ScrollReveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3 mb-14">
              {Object.entries(levelStyle).map(([label, cls]) => (
                <span key={label} className={`text-xs px-3 py-1 rounded-full ${cls}`}>
                  {label}
                </span>
              ))}
              <span className="text-xs text-muted-foreground self-center ml-2">— proficiency level</span>
            </div>
          </ScrollReveal>

          {/* Categories */}
          <div className="space-y-16">
            {categories.map((cat, catIdx) => (
              <div key={cat.title}>
                <ScrollReveal direction={catIdx % 2 === 0 ? "right" : "left"}>
                  <div className="flex items-center gap-4 mb-8">
                    <motion.div
                      className={`h-1 w-12 bg-gradient-to-r ${cat.color} rounded-full`}
                      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    />
                    <h2 className="text-xl font-bold text-white">{cat.title}</h2>
                  </div>
                </ScrollReveal>

                <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4" staggerDelay={0.08}>
                  {cat.tools.map((tool) => (
                    <StaggerItem key={tool.name} direction="zoom">
                      <motion.div
                        className="glass-card rounded-2xl p-5 flex flex-col items-center text-center group relative overflow-hidden cursor-default"
                        whileHover={{ y: -8, boxShadow: `0 20px 50px ${cat.glow}` }}
                        transition={{ type: "spring", stiffness: 280, damping: 20 }}
                      >
                        {/* Glow bg */}
                        <motion.div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                          style={{ background: `radial-gradient(circle at 50% 30%, ${cat.glow}, transparent 70%)` }}
                          transition={{ duration: 0.3 }}
                        />

                        {/* Icon */}
                        <div className="w-14 h-14 flex items-center justify-center mb-3 relative z-10">
                          <motion.img
                            src={tool.icon}
                            alt={tool.name}
                            className="w-full h-full object-contain drop-shadow-lg"
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                        </div>

                        {/* Name */}
                        <h3 className="text-sm font-bold text-white mb-1 relative z-10">{tool.name}</h3>

                        {/* Level badge */}
                        <span className={`text-[10px] px-2 py-0.5 rounded-full mb-2 relative z-10 ${levelStyle[tool.level]}`}>
                          {tool.level}
                        </span>

                        {/* Description — on hover */}
                        <p className="text-[11px] text-muted-foreground leading-snug opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10 line-clamp-3">
                          {tool.desc}
                        </p>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <ScrollReveal delay={0.2}>
            <div className="mt-20 text-center glass-card rounded-2xl p-10 max-w-2xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-600/5 rounded-2xl" />
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Always Learning</h3>
              <p className="text-muted-foreground relative z-10 mb-6">
                This stack grows every week. Currently exploring deep learning basics and building more AI tools.
              </p>
              <a
                href="https://github.com/Swayam5292"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-white/20 text-white font-medium hover:from-cyan-500/30 hover:to-purple-600/30 transition-all hover:-translate-y-0.5 relative z-10"
              >
                Follow My Progress on GitHub
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageLayout>
  );
}
