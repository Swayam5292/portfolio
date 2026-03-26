import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../ui/scroll-reveal";
import { motion } from "framer-motion";
import { Terminal, BrainCircuit, Code2, Github, Linkedin } from "lucide-react";

const stats = [
  { label: "GitHub Repos", value: "4+", color: "text-cyan-400" },
  { label: "AI Projects Built", value: "2+", color: "text-purple-400" },
  { label: "Languages Known", value: "4", color: "text-blue-400" },
  { label: "Available", value: "Yes!", color: "text-emerald-400" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="blur">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              About <span className="text-cyan-400">Me</span>
            </h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar + stats */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              {/* Avatar card */}
              <div className="relative group">
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-20"
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="relative aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden glass-card p-2">
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-purple-600/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      <motion.div
                        className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 mx-auto mb-4 flex items-center justify-center text-4xl font-bold text-white shadow-[0_0_40px_rgba(34,211,238,0.4)]"
                        animate={{ boxShadow: ["0 0 20px rgba(34,211,238,0.3)", "0 0 60px rgba(168,85,247,0.5)", "0 0 20px rgba(34,211,238,0.3)"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        SK
                      </motion.div>
                      <p className="text-white font-bold text-xl">Swayam Kerekar</p>
                      <p className="text-muted-foreground text-sm mt-1">AI/ML Enthusiast</p>
                      <div className="flex justify-center gap-3 mt-4">
                        <a href="https://github.com/Swayam5292" target="_blank" rel="noopener noreferrer"
                           className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors">
                          <Github size={18} />
                        </a>
                        <a href="https://www.linkedin.com/in/swayam-kerekar-8063a334a/" target="_blank" rel="noopener noreferrer"
                           className="p-2 rounded-lg bg-white/5 hover:bg-blue-500/20 text-muted-foreground hover:text-blue-400 transition-colors">
                          <Linkedin size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats grid */}
              <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.1}>
                {stats.map((stat) => (
                  <StaggerItem key={stat.label} direction="zoom">
                    <motion.div
                      className="glass-card rounded-xl p-4 text-center"
                      whileHover={{ scale: 1.05, y: -4 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </ScrollReveal>

          {/* Bio */}
          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Hey! I'm <span className="text-white font-semibold">Swayam Kerekar</span>, a Computer Engineering student with a strong curiosity for <span className="text-cyan-400 font-medium">AI, Machine Learning, and Data Analytics</span>. I love building things that actually work — from data pipelines to AI-powered tools.
              </p>
              <p>
                My journey started with Python and quickly grew into exploring how data can be used to make smarter decisions. I've been actively building projects on GitHub, including AI tools and decision-support systems, all while sharpening my foundations in ML and data science.
              </p>
              <p>
                I'm currently learning and growing every day — comfortable with the basics of ML, working on hands-on projects, and always looking for opportunities to collaborate, intern, and contribute.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                {[
                  { icon: <BrainCircuit size={22} />, color: "cyan", title: "AI Curious", desc: "Exploring ML fundamentals" },
                  { icon: <Terminal size={22} />, color: "purple", title: "Data Driven", desc: "EDA & analysis with Python" },
                  { icon: <Code2 size={22} />, color: "blue", title: "Builder", desc: "Turning ideas into code" },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    className="flex items-start gap-3"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className={`p-2 rounded-lg bg-${item.color}-500/10 text-${item.color}-400 shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm">{item.title}</h4>
                      <p className="text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
