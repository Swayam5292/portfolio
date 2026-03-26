import { PageLayout } from "../components/layout/page-layout";
import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../components/ui/scroll-reveal";
import { motion } from "framer-motion";
import {
  Code, Github, GraduationCap, Globe, Layers, ExternalLink,
  Cloud, Database, Brain, BarChart2, Building2, Cpu, Shield, Sparkles, FlaskConical,
} from "lucide-react";

/* ─── TIMELINE ─── */
const timelineItems = [
  {
    id: 1, icon: <GraduationCap size={18} />, color: "cyan",
    title: "Started Computer Engineering", org: "B.E. — Active Student", date: "2024 – Present",
    desc: "Enrolled in Computer Engineering. Began self-learning Python and exploring data science and AI/ML alongside coursework.",
    link: null,
  },
  {
    id: 2, icon: <Github size={18} />, color: "purple",
    title: "Joined GitHub", org: "github.com/Swayam5292", date: "Oct 2025",
    desc: "Started my open-source journey. Committed to building in public and sharing real projects.",
    link: "https://github.com/Swayam5292",
  },
  {
    id: 3, icon: <Globe size={18} />, color: "blue",
    title: "harbour-tech-", org: "HTML Web Project", date: "Mar 2026",
    desc: "Built a full HTML/CSS web project from scratch — hands-on frontend fundamentals and real deployment practice.",
    link: "https://github.com/Swayam5292/harbour-tech-",
  },
  {
    id: 4, icon: <Code size={18} />, color: "pink",
    title: "charm-my-ai", org: "TypeScript AI Project", date: "Mar 2026",
    desc: "Built an AI-powered application in TypeScript — my first step into applied AI development.",
    link: "https://github.com/Swayam5292/charm-my-ai",
  },
  {
    id: 5, icon: <Layers size={18} />, color: "green",
    title: "descision-ai", org: "AI Decision Tool", date: "Mar 2026",
    desc: "Created an AI-assisted decision-making tool that translates inputs into intelligent recommendations.",
    link: "https://github.com/Swayam5292/descision-ai",
  },
];

/* ─── ALL 14 CERTIFICATIONS ─── */
const certs = [
  {
    id: 1,
    name: "Microsoft Azure AI Essentials Professional Certificate",
    issuer: "Microsoft & LinkedIn",
    date: "Jan 2026",
    icon: <Cloud size={18} />,
    color: "blue",
    tag: "Cloud · AI",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 2,
    name: "Career Essentials in Business Analysis",
    issuer: "Microsoft & LinkedIn",
    date: "Dec 2025",
    icon: <BarChart2 size={18} />,
    color: "blue",
    tag: "Analytics",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 3,
    name: "AI for Business Professionals",
    issuer: "HP LIFE",
    date: "Dec 2025",
    icon: <Brain size={18} />,
    color: "orange",
    tag: "AI · Business",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 4,
    name: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn Learning",
    date: "Dec 2025",
    icon: <Sparkles size={18} />,
    color: "purple",
    tag: "Gen AI",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 5,
    name: "Career Essentials in Data Analysis",
    issuer: "Microsoft & LinkedIn",
    date: "Dec 2025",
    icon: <BarChart2 size={18} />,
    color: "cyan",
    tag: "Data Analytics",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 6,
    name: "Data Science & Analytics",
    issuer: "HP LIFE",
    date: "Sep 2025",
    icon: <FlaskConical size={18} />,
    color: "orange",
    tag: "Data Science",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 7,
    name: "AWS Foundations: Machine Learning Basics",
    issuer: "Amazon Web Services",
    date: "Sep 2025",
    icon: <Cloud size={18} />,
    color: "yellow",
    tag: "ML · AWS",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 8,
    name: "Oracle Data Platform 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "Aug 2025",
    icon: <Database size={18} />,
    color: "red",
    tag: "Database · Cloud",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 9,
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "Aug 2025",
    icon: <Shield size={18} />,
    color: "red",
    tag: "Cloud · AI",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 10,
    name: "Generative AI Fundamentals",
    issuer: "Google Cloud × Simplilearn",
    date: "Jul 2025",
    icon: <Sparkles size={18} />,
    color: "green",
    tag: "Gen AI · Google",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 11,
    name: "Google Analytics Certification",
    issuer: "Google",
    date: "Jul 2025 · Expires Jul 2026",
    icon: <Globe size={18} />,
    color: "green",
    tag: "Analytics",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 12,
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata",
    date: "Jul 2025",
    icon: <Cpu size={18} />,
    color: "purple",
    tag: "Gen AI · Analytics",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 13,
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia",
    date: "Jun 2025",
    icon: <BarChart2 size={18} />,
    color: "cyan",
    tag: "Data Analytics",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
  {
    id: 14,
    name: "Technology Job Simulation",
    issuer: "Deloitte Australia",
    date: "Jun 2025",
    icon: <Building2 size={18} />,
    color: "cyan",
    tag: "Technology",
    link: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/",
  },
];

/* ─── COLOR MAPS ─── */
const timelineColor: Record<string, { dot: string; border: string; badge: string }> = {
  cyan:   { dot: "border-cyan-400 text-cyan-400 bg-cyan-500/10 shadow-[0_0_14px_rgba(34,211,238,0.4)]",     border: "border-cyan-400/25",   badge: "bg-cyan-500/10 text-cyan-400" },
  purple: { dot: "border-purple-400 text-purple-400 bg-purple-500/10 shadow-[0_0_14px_rgba(168,85,247,0.4)]", border: "border-purple-400/25", badge: "bg-purple-500/10 text-purple-400" },
  blue:   { dot: "border-blue-400 text-blue-400 bg-blue-500/10 shadow-[0_0_14px_rgba(59,130,246,0.4)]",     border: "border-blue-400/25",   badge: "bg-blue-500/10 text-blue-400" },
  pink:   { dot: "border-pink-400 text-pink-400 bg-pink-500/10 shadow-[0_0_14px_rgba(236,72,153,0.4)]",     border: "border-pink-400/25",   badge: "bg-pink-500/10 text-pink-400" },
  green:  { dot: "border-emerald-400 text-emerald-400 bg-emerald-500/10 shadow-[0_0_14px_rgba(52,211,153,0.4)]", border: "border-emerald-400/25", badge: "bg-emerald-500/10 text-emerald-400" },
};

const certColors: Record<string, { glow: string; accent: string; icon: string; tag: string; border: string }> = {
  blue:   { glow: "rgba(59,130,246,0.18)",   accent: "from-blue-500 to-cyan-400",      icon: "bg-blue-500/15 text-blue-400",     tag: "bg-blue-500/10 text-blue-400 border-blue-500/20",    border: "border-blue-400/20" },
  purple: { glow: "rgba(168,85,247,0.18)",   accent: "from-purple-500 to-pink-500",    icon: "bg-purple-500/15 text-purple-400", tag: "bg-purple-500/10 text-purple-400 border-purple-500/20", border: "border-purple-400/20" },
  cyan:   { glow: "rgba(34,211,238,0.18)",   accent: "from-cyan-400 to-blue-500",      icon: "bg-cyan-500/15 text-cyan-400",     tag: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",    border: "border-cyan-400/20" },
  green:  { glow: "rgba(52,211,153,0.18)",   accent: "from-emerald-400 to-teal-500",   icon: "bg-emerald-500/15 text-emerald-400", tag: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", border: "border-emerald-400/20" },
  orange: { glow: "rgba(251,146,60,0.18)",   accent: "from-orange-400 to-amber-500",   icon: "bg-orange-500/15 text-orange-400", tag: "bg-orange-500/10 text-orange-400 border-orange-500/20",  border: "border-orange-400/20" },
  yellow: { glow: "rgba(234,179,8,0.18)",    accent: "from-yellow-400 to-orange-500",  icon: "bg-yellow-500/15 text-yellow-400", tag: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",  border: "border-yellow-400/20" },
  red:    { glow: "rgba(239,68,68,0.18)",    accent: "from-red-500 to-orange-500",     icon: "bg-red-500/15 text-red-400",       tag: "bg-red-500/10 text-red-400 border-red-500/20",           border: "border-red-400/20" },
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
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" /> Real GitHub activity
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400 inline-block" /> 14 LinkedIn certifications
                </span>
              </div>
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
                <motion.div className="h-full bg-gradient-to-b from-cyan-500/60 via-purple-500/40 to-emerald-500/20"
                  initial={{ scaleY: 0, originY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }}
                  transition={{ duration: 1.8, ease: "easeOut" }} />
              </div>

              <StaggerContainer className="space-y-8 sm:pl-16" staggerDelay={0.14}>
                {timelineItems.map((item) => {
                  const c = timelineColor[item.color];
                  return (
                    <StaggerItem key={item.id} direction="left">
                      <div className="relative">
                        <motion.div
                          className={`hidden sm:flex absolute -left-[52px] top-5 w-10 h-10 rounded-full border-2 items-center justify-center z-10 ${c.dot}`}
                          whileInView={{ scale: [0, 1.25, 1] }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                        >
                          {item.icon}
                        </motion.div>
                        <motion.div
                          className={`glass-card p-6 rounded-2xl border ${c.border} relative group overflow-hidden`}
                          whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}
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
              <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <span className="w-8 h-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full inline-block" />
                  Certifications
                </h2>
                <a href="https://www.linkedin.com/in/swayam-kerekar-8063a334a/details/certifications/"
                  target="_blank" rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                  View all on LinkedIn <ExternalLink size={11} />
                </a>
              </div>
              <p className="text-muted-foreground text-sm mb-10">
                {certs.length} certifications across AI, Cloud, Data Analytics, and more.
              </p>
            </ScrollReveal>

            <StaggerContainer className="grid sm:grid-cols-2 gap-4" staggerDelay={0.07}>
              {certs.map((cert) => {
                const c = certColors[cert.color];
                return (
                  <StaggerItem key={cert.id} direction="zoom">
                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`glass-card rounded-2xl p-5 relative overflow-hidden group flex flex-col h-full border ${c.border} cursor-pointer`}
                      whileHover={{ y: -6, boxShadow: `0 20px 50px ${c.glow}` }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                      {/* Top gradient stripe */}
                      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${c.accent} rounded-t-2xl`} />
                      {/* Hover glow */}
                      <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl transition-opacity duration-300"
                        style={{ background: `radial-gradient(circle at 50% 0%, ${c.glow}, transparent 65%)` }} />

                      <div className="relative z-10 flex items-start gap-4">
                        {/* Icon */}
                        <div className={`p-2.5 rounded-xl shrink-0 ${c.icon}`}>
                          {cert.icon}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="text-sm font-bold text-white leading-snug group-hover:text-cyan-300 transition-colors">
                              {cert.name}
                            </h3>
                            <ExternalLink size={13} className="shrink-0 text-muted-foreground group-hover:text-white transition-colors mt-0.5" />
                          </div>
                          <p className="text-xs text-muted-foreground mb-2">{cert.issuer}</p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${c.tag}`}>
                              {cert.tag}
                            </span>
                            <span className="text-[10px] text-muted-foreground">{cert.date}</span>
                          </div>
                        </div>
                      </div>
                    </motion.a>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Stats bar */}
            <ScrollReveal delay={0.3}>
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Total Certs", value: "14", color: "text-cyan-400" },
                  { label: "Microsoft", value: "4", color: "text-blue-400" },
                  { label: "Oracle / AWS", value: "3", color: "text-orange-400" },
                  { label: "Google", value: "2", color: "text-green-400" },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                    <div className={`text-2xl font-extrabold mb-1 ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
