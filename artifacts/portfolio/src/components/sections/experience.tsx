import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../ui/scroll-reveal";
import { motion } from "framer-motion";
import { Code, Github, GraduationCap, Globe, Layers } from "lucide-react";

/**
 * Timeline data based on:
 * - GitHub: https://github.com/Swayam5292 (account created Oct 2025, 3 public repos)
 * - Repos: charm-my-ai (TypeScript, Mar 2026), harbour-tech- (HTML, Mar 2026), descision-ai (Mar 2026)
 * - LinkedIn: https://www.linkedin.com/in/swayam-kerekar-8063a334a/
 *
 * NOTE: Certifications from LinkedIn can be added below under `certifications` in certifications.tsx.
 */
const timelineData = [
  {
    id: 1,
    type: "education",
    title: "Started Computer Engineering",
    organization: "Pursuing B.E. — Active Student",
    date: "2024 – Present",
    description:
      "Enrolled in Computer Engineering, building foundations across programming, data structures, and systems. Began self-learning Python and exploring data science and AI/ML alongside college coursework.",
    icon: <GraduationCap size={20} />,
    color: "cyan",
  },
  {
    id: 2,
    type: "project",
    title: "GitHub Account Created",
    organization: "github.com/Swayam5292",
    date: "Oct 2025",
    description:
      "Started my open-source journey on GitHub. Began committing personal projects and experimenting with code publicly — marking the start of building a real developer portfolio.",
    icon: <Github size={20} />,
    color: "purple",
    link: "https://github.com/Swayam5292",
  },
  {
    id: 3,
    type: "project",
    title: "harbour-tech-",
    organization: "HTML Project — github.com/Swayam5292",
    date: "Mar 2026",
    description:
      "Built an HTML-based web project. Hands-on practice with front-end fundamentals — structure, layout, and styling to create a functional web presence.",
    icon: <Globe size={20} />,
    color: "blue",
    link: "https://github.com/Swayam5292/harbour-tech-",
  },
  {
    id: 4,
    type: "project",
    title: "charm-my-ai",
    organization: "TypeScript AI Project — github.com/Swayam5292",
    date: "Mar 2026",
    description:
      "Developed an AI-powered tool using TypeScript. Explored AI API integrations and built a working product that interacts with AI models — a major step into applied AI development.",
    icon: <Code size={20} />,
    color: "pink",
    link: "https://github.com/Swayam5292/charm-my-ai",
  },
  {
    id: 5,
    type: "project",
    title: "descision-ai",
    organization: "AI Tool — github.com/Swayam5292",
    date: "Mar 2026",
    description:
      "Created an AI-assisted decision-making tool. Focuses on structured problem inputs and intelligent output — showcasing ability to translate real-world problems into AI-driven solutions.",
    icon: <Layers size={20} />,
    color: "green",
    link: "https://github.com/Swayam5292/descision-ai",
  },
];

const colorMap: Record<string, { border: string; iconCls: string; badge: string }> = {
  cyan:   { border: "border-cyan-400/30",   iconCls: "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.4)]",   badge: "bg-cyan-500/10 text-cyan-400" },
  purple: { border: "border-purple-400/30", iconCls: "bg-purple-500/10 border-purple-400 text-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.4)]", badge: "bg-purple-500/10 text-purple-400" },
  blue:   { border: "border-blue-400/30",   iconCls: "bg-blue-500/10 border-blue-400 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]",   badge: "bg-blue-500/10 text-blue-400" },
  pink:   { border: "border-pink-400/30",   iconCls: "bg-pink-500/10 border-pink-400 text-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.4)]",   badge: "bg-pink-500/10 text-pink-400" },
  green:  { border: "border-emerald-400/30",iconCls: "bg-emerald-500/10 border-emerald-400 text-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.4)]", badge: "bg-emerald-500/10 text-emerald-400" },
};

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Scan line effect */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent pointer-events-none"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="blur">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              <TextReveal text="My Journey" className="text-white" />
            </h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <p className="text-muted-foreground mt-4 text-sm max-w-lg mx-auto">
              Based on my real GitHub activity. Certifications from LinkedIn will appear in the section below.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Animated timeline line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2">
            <motion.div
              className="h-full bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-emerald-500/20"
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: "easeOut" }}
            />
          </div>

          <StaggerContainer className="space-y-12" staggerDelay={0.13}>
            {timelineData.map((item, index) => {
              const c = colorMap[item.color];
              return (
                <StaggerItem key={item.id} direction={index % 2 === 0 ? "right" : "left"}>
                  <div className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    {/* Dot */}
                    <motion.div
                      className={`absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-card border-2 flex items-center justify-center z-10 ${c.iconCls}`}
                      whileInView={{ scale: [0, 1.25, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      {item.icon}
                    </motion.div>

                    {/* Card */}
                    <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12"} pt-1`}>
                      <motion.div
                        className={`glass-card p-6 rounded-2xl border ${c.border} relative group overflow-hidden`}
                        whileHover={{ y: -6 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <motion.div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-2xl pointer-events-none transition-opacity duration-400"
                          style={{ background: "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.06), transparent 70%)" }}
                        />
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${c.badge}`}>{item.date}</span>
                          {item.link && (
                            <a href={item.link} target="_blank" rel="noopener noreferrer"
                               className="text-xs text-muted-foreground hover:text-white transition-colors underline underline-offset-2">
                              View on GitHub ↗
                            </a>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                        <h4 className="text-muted-foreground text-sm font-medium mb-3">{item.organization}</h4>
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
