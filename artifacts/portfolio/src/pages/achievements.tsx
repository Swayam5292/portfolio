import { PageLayout } from "../components/layout/page-layout";
import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../components/ui/scroll-reveal";
import { motion } from "framer-motion";
import { Code, Github, GraduationCap, Globe, Layers, ExternalLink, BookOpen, Award, Clock, CheckCircle } from "lucide-react";

/* ─────────────── TIMELINE DATA ─────────────── */
/* Based on: github.com/Swayam5292 (Oct 2025 onwards) */
/* Update certifications below once you have LinkedIn data */
const timelineItems = [
  {
    id: 1,
    icon: <GraduationCap size={18} />,
    title: "Started Computer Engineering",
    org: "B.E. — Active Student",
    date: "2024 – Present",
    desc: "Enrolled in Computer Engineering. Began self-learning Python and exploring data science and AI/ML alongside coursework.",
    color: "cyan",
    link: null,
  },
  {
    id: 2,
    icon: <Github size={18} />,
    title: "Joined GitHub",
    org: "github.com/Swayam5292",
    date: "Oct 2025",
    desc: "Started my open-source journey. Committed to building in public and sharing real projects with the developer community.",
    color: "purple",
    link: "https://github.com/Swayam5292",
  },
  {
    id: 3,
    icon: <Globe size={18} />,
    title: "harbour-tech-",
    org: "HTML Web Project",
    date: "Mar 2026",
    desc: "Built a full HTML/CSS web project from scratch — hands-on frontend fundamentals and real deployment practice.",
    color: "blue",
    link: "https://github.com/Swayam5292/harbour-tech-",
  },
  {
    id: 4,
    icon: <Code size={18} />,
    title: "charm-my-ai",
    org: "TypeScript AI Project",
    date: "Mar 2026",
    desc: "Built an AI-powered application in TypeScript — my first step into applied AI development using real language model APIs.",
    color: "pink",
    link: "https://github.com/Swayam5292/charm-my-ai",
  },
  {
    id: 5,
    icon: <Layers size={18} />,
    title: "descision-ai",
    org: "AI Decision Tool",
    date: "Mar 2026",
    desc: "Created an AI-assisted decision-making tool. Translates structured inputs into intelligent, actionable recommendations.",
    color: "green",
    link: "https://github.com/Swayam5292/descision-ai",
  },
];

/* ─────────────── CERTIFICATIONS ─────────────── */
/* TODO: Update these with your actual LinkedIn certifications */
const certs = [
  {
    id: 1,
    name: "Python for Data Science & AI",
    issuer: "IBM / Coursera",
    date: "In Progress",
    status: "active" as const,
    icon: <BookOpen size={18} />,
    desc: "Core Python, Pandas, NumPy, and intro to ML workflows.",
    link: "https://www.coursera.org/",
    color: "cyan",
  },
  {
    id: 2,
    name: "Machine Learning Fundamentals",
    issuer: "Kaggle Learn",
    date: "2025",
    status: "completed" as const,
    icon: <Award size={18} />,
    desc: "Supervised learning, model evaluation, and prediction pipelines.",
    link: "https://www.kaggle.com/learn",
    color: "purple",
  },
  {
    id: 3,
    name: "SQL for Data Analysis",
    issuer: "Mode Analytics",
    date: "2025",
    status: "completed" as const,
    icon: <CheckCircle size={18} />,
    desc: "Queries, joins, aggregations, and data exploration in SQL.",
    link: "https://mode.com/sql-tutorial/",
    color: "blue",
  },
  {
    id: 4,
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI",
    date: "Planned",
    status: "planned" as const,
    icon: <Clock size={18} />,
    desc: "Neural networks, backpropagation, and intro to TensorFlow.",
    link: "https://www.deeplearning.ai/",
    color: "green",
  },
];

/* ─────────────── COLOR MAPS ─────────────── */
const timelineColor: Record<string, { dot: string; border: string; badge: string }> = {
  cyan:   { dot: "border-cyan-400 text-cyan-400 bg-cyan-500/10 shadow-[0_0_14px_rgba(34,211,238,0.4)]",   border: "border-cyan-400/25",   badge: "bg-cyan-500/10 text-cyan-400" },
  purple: { dot: "border-purple-400 text-purple-400 bg-purple-500/10 shadow-[0_0_14px_rgba(168,85,247,0.4)]", border: "border-purple-400/25", badge: "bg-purple-500/10 text-purple-400" },
  blue:   { dot: "border-blue-400 text-blue-400 bg-blue-500/10 shadow-[0_0_14px_rgba(59,130,246,0.4)]",   border: "border-blue-400/25",   badge: "bg-blue-500/10 text-blue-400" },
  pink:   { dot: "border-pink-400 text-pink-400 bg-pink-500/10 shadow-[0_0_14px_rgba(236,72,153,0.4)]",   border: "border-pink-400/25",   badge: "bg-pink-500/10 text-pink-400" },
  green:  { dot: "border-emerald-400 text-emerald-400 bg-emerald-500/10 shadow-[0_0_14px_rgba(52,211,153,0.4)]", border: "border-emerald-400/25", badge: "bg-emerald-500/10 text-emerald-400" },
};

const certStatus = {
  completed: { label: "Completed", cls: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" },
  active:    { label: "In Progress", cls: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30" },
  planned:   { label: "Planned",    cls: "bg-white/8 text-muted-foreground border border-white/15" },
};

const certGlow: Record<string, string> = {
  cyan: "rgba(34,211,238,0.18)", purple: "rgba(168,85,247,0.18)", blue: "rgba(59,130,246,0.18)", green: "rgba(52,211,153,0.18)",
};
const certAccent: Record<string, string> = {
  cyan: "from-cyan-500 to-blue-500", purple: "from-purple-500 to-pink-500", blue: "from-blue-500 to-cyan-400", green: "from-emerald-500 to-teal-400",
};

export default function AchievementsPage() {
  return (
    <PageLayout>
      <div className="pt-28 pb-24 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── PAGE HEADER ── */}
          <ScrollReveal direction="blur">
            <div className="text-center mb-20">
              <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">My Story So Far</p>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-4">
                <TextReveal text="Journey & Achievements" className="text-white" />
              </h1>
              <motion.div className="w-28 h-1 bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 mx-auto rounded-full mb-6"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} />
              <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                Based on real GitHub activity · Certifications sourced from LinkedIn
              </p>
            </div>
          </ScrollReveal>

          {/* ── TIMELINE ── */}
          <section className="mb-28 relative">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="w-8 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full inline-block" />
                Timeline
              </h2>
            </ScrollReveal>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 hidden sm:block">
                <motion.div className="h-full bg-gradient-to-b from-cyan-500/50 via-purple-500/40 to-emerald-500/20"
                  initial={{ scaleY: 0, originY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: "easeOut" }} />
              </div>

              <StaggerContainer className="space-y-8 sm:pl-16" staggerDelay={0.14}>
                {timelineItems.map((item) => {
                  const c = timelineColor[item.color];
                  return (
                    <StaggerItem key={item.id} direction="left">
                      <div className="relative">
                        {/* Dot — left absolute on sm+ */}
                        <motion.div
                          className={`hidden sm:flex absolute -left-[52px] top-5 w-10 h-10 rounded-full border-2 items-center justify-center z-10 ${c.dot}`}
                          whileInView={{ scale: [0, 1.25, 1] }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                        />
                        <motion.div
                          className={`hidden sm:flex absolute -left-[52px] top-5 w-10 h-10 rounded-full border-2 items-center justify-center z-10 ${c.dot}`}
                          whileInView={{ scale: [0, 1.25, 1] }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                        >
                          {item.icon}
                        </motion.div>

                        {/* Card */}
                        <motion.div
                          className={`glass-card p-6 rounded-2xl border ${c.border} relative group overflow-hidden`}
                          whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}
                          transition={{ type: "spring", stiffness: 280, damping: 20 }}
                        >
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl transition-opacity duration-400"
                            style={{ background: "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.05), transparent 70%)" }} />

                          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                            <div className="flex items-center gap-2">
                              <span className={`sm:hidden w-7 h-7 rounded-full border flex items-center justify-center text-[11px] ${c.dot}`}>{item.icon}</span>
                              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${c.badge}`}>{item.date}</span>
                            </div>
                            {item.link && (
                              <a href={item.link} target="_blank" rel="noopener noreferrer"
                                className="text-xs text-muted-foreground hover:text-white transition-colors flex items-center gap-1">
                                GitHub <ExternalLink size={10} />
                              </a>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-white mb-0.5">{item.title}</h3>
                          <p className="text-sm text-muted-foreground font-medium mb-3">{item.org}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        </motion.div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </section>

          {/* ── CERTIFICATIONS ── */}
          <section>
            <ScrollReveal>
              <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <span className="w-8 h-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full inline-block" />
                  Certifications
                </h2>
                <a href="https://www.linkedin.com/in/swayam-kerekar-8063a334a/" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                  View on LinkedIn <ExternalLink size={11} />
                </a>
              </div>
            </ScrollReveal>

            <StaggerContainer className="grid sm:grid-cols-2 gap-5" staggerDelay={0.1}>
              {certs.map((cert) => {
                const status = certStatus[cert.status];
                return (
                  <StaggerItem key={cert.id} direction="zoom">
                    <motion.div
                      className="glass-card rounded-2xl p-6 relative overflow-hidden group h-full"
                      whileHover={{ y: -7, boxShadow: `0 24px 60px ${certGlow[cert.color]}` }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                      {/* Top gradient stripe */}
                      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${certAccent[cert.color]} rounded-t-2xl`} />

                      {/* Hover glow */}
                      <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl transition-opacity duration-400"
                        style={{ background: `radial-gradient(circle at 50% 0%, ${certGlow[cert.color]}, transparent 70%)` }} />

                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className={`p-2.5 rounded-xl bg-gradient-to-br ${certAccent[cert.color]} bg-opacity-10 text-white`}>
                            {cert.icon}
                          </div>
                          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${status.cls} ${cert.status === "active" ? "animate-pulse" : ""}`}>
                            {status.label}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">{cert.name}</h3>
                        <p className="text-xs text-muted-foreground mb-2 font-medium">{cert.issuer}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">{cert.desc}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-white/10">
                          <span className="text-xs text-muted-foreground">{cert.date}</span>
                          <a href={cert.link} target="_blank" rel="noopener noreferrer"
                            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors">
                            View <ExternalLink size={10} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            <ScrollReveal delay={0.3}>
              <p className="text-center text-xs text-muted-foreground mt-8">
                Certifications will be updated as LinkedIn data is added · 
                <a href="https://www.linkedin.com/in/swayam-kerekar-8063a334a/" target="_blank" rel="noopener noreferrer"
                  className="text-blue-400 hover:underline ml-1">View LinkedIn profile</a>
              </p>
            </ScrollReveal>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
