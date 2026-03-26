import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../ui/scroll-reveal";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Code, Star } from "lucide-react";

const timelineData = [
  {
    id: 1,
    type: "education",
    title: "B.E. Computer Engineering",
    organization: "Currently Enrolled",
    date: "2024 – Present",
    description:
      "Pursuing Computer Engineering with a strong focus on AI/ML and Data Analytics. Actively building real-world projects and exploring machine learning, Python, and data science fundamentals alongside coursework.",
    icon: <GraduationCap size={20} />,
    color: "cyan",
  },
  {
    id: 2,
    type: "project",
    title: "charm-my-ai",
    organization: "GitHub — Swayam5292",
    date: "2026",
    description:
      "Built an AI-powered personal project exploring generative AI interactions. Demonstrates hands-on experimentation with AI APIs and real-world application development using Python.",
    icon: <Code size={20} />,
    color: "purple",
    link: "https://github.com/Swayam5292/charm-my-ai",
  },
  {
    id: 3,
    type: "project",
    title: "descision-ai",
    organization: "GitHub — Swayam5292",
    date: "Mar 2026",
    description:
      "Developed an AI-assisted decision-making tool. Showcases understanding of AI workflows, data input processing, and structured output for real-world decisions — built independently from scratch.",
    icon: <Star size={20} />,
    color: "blue",
    link: "https://github.com/Swayam5292/descision-ai",
  },
  {
    id: 4,
    type: "achievement",
    title: "Active Open-Source Contributor",
    organization: "GitHub — 4+ Public Repositories",
    date: "2025 – Present",
    description:
      "Maintaining multiple public GitHub repositories spanning AI tools, data analysis projects, and web applications. Committed to learning in public, sharing code, and building a portfolio that reflects real technical growth.",
    icon: <Award size={20} />,
    color: "pink",
  },
  {
    id: 5,
    type: "skill",
    title: "Self-Taught Python & Data Science",
    organization: "Independent Learning",
    date: "2024 – Present",
    description:
      "Dedicated to mastering Python for data science through consistent practice. Working with Pandas, NumPy, Matplotlib, and Scikit-learn to build EDA pipelines and beginner ML models.",
    icon: <Briefcase size={20} />,
    color: "green",
  },
];

const colorMap: Record<string, { border: string; glow: string; icon: string; badge: string }> = {
  cyan:   { border: "border-cyan-400/40",   glow: "shadow-cyan-500/20",   icon: "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.4)]",   badge: "bg-cyan-500/10 text-cyan-400" },
  purple: { border: "border-purple-400/40", glow: "shadow-purple-500/20", icon: "bg-purple-500/10 border-purple-400 text-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.4)]", badge: "bg-purple-500/10 text-purple-400" },
  blue:   { border: "border-blue-400/40",   glow: "shadow-blue-500/20",   icon: "bg-blue-500/10 border-blue-400 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]",   badge: "bg-blue-500/10 text-blue-400" },
  pink:   { border: "border-pink-400/40",   glow: "shadow-pink-500/20",   icon: "bg-pink-500/10 border-pink-400 text-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.4)]",   badge: "bg-pink-500/10 text-pink-400" },
  green:  { border: "border-emerald-400/40",glow: "shadow-emerald-500/20",icon: "bg-emerald-500/10 border-emerald-400 text-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.4)]", badge: "bg-emerald-500/10 text-emerald-400" },
};

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-black/20 overflow-hidden">
      {/* Animated horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent pointer-events-none"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="blur">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              <TextReveal text="Journey & Achievements" className="text-white" />
            </h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <p className="text-muted-foreground mt-4 text-sm">Based on GitHub activity & learning journey</p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Central timeline line with animation */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2">
            <motion.div
              className="h-full bg-gradient-to-b from-cyan-500/60 via-purple-500/60 to-pink-500/20"
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          <StaggerContainer className="space-y-12" staggerDelay={0.15}>
            {timelineData.map((item, index) => {
              const c = colorMap[item.color];
              return (
                <StaggerItem key={item.id} direction={index % 2 === 0 ? "right" : "left"}>
                  <div className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>

                    {/* Timeline dot */}
                    <motion.div
                      className={`absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-card border-2 flex items-center justify-center z-10 ${c.icon}`}
                      whileHover={{ scale: 1.2 }}
                      whileInView={{ scale: [0, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, times: [0, 0.7, 1] }}
                    >
                      {item.icon}
                    </motion.div>

                    {/* Card */}
                    <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12"} pt-1`}>
                      <motion.div
                        className={`glass-card p-6 rounded-2xl border ${c.border} relative group overflow-hidden`}
                        whileHover={{ y: -6, boxShadow: `0 20px 40px rgba(0,0,0,0.3)` }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        {/* Hover glow overlay */}
                        <motion.div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl transition-opacity duration-300"
                          style={{ background: `radial-gradient(circle at 50% 0%, ${c.glow.replace("shadow-", "")}, transparent 70%)` }}
                        />

                        <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>{item.date}</span>
                          {item.link && (
                            <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-white transition-colors underline underline-offset-2">
                              View on GitHub ↗
                            </a>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                        <h4 className="text-muted-foreground text-sm font-medium mb-4">{item.organization}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                      </motion.div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
