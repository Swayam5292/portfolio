import { ScrollReveal, StaggerContainer, StaggerItem } from "../ui/scroll-reveal";
import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Award, CheckCircle, Clock } from "lucide-react";

const certs = [
  {
    id: 1,
    name: "Python for Data Science & AI",
    issuer: "IBM / Coursera",
    date: "In Progress",
    status: "active",
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(34,211,238,0.3)",
    icon: <BookOpen size={20} />,
    description: "Core Python, Pandas, NumPy, and intro to ML with Scikit-learn.",
    link: "https://www.coursera.org/",
  },
  {
    id: 2,
    name: "Machine Learning Fundamentals",
    issuer: "Self-Study / Kaggle",
    date: "2025",
    status: "completed",
    color: "from-purple-500 to-pink-600",
    glow: "rgba(168,85,247,0.3)",
    icon: <Award size={20} />,
    description: "Supervised learning, regression, classification, and model evaluation.",
    link: "https://www.kaggle.com/learn",
  },
  {
    id: 3,
    name: "SQL for Data Analysis",
    issuer: "Mode Analytics / Self-Study",
    date: "2025",
    status: "completed",
    color: "from-blue-500 to-cyan-400",
    glow: "rgba(59,130,246,0.3)",
    icon: <CheckCircle size={20} />,
    description: "Writing SQL queries for EDA, joins, aggregations, and window functions.",
    link: "https://mode.com/sql-tutorial/",
  },
  {
    id: 4,
    name: "Deep Learning Basics",
    issuer: "DeepLearning.AI / Coursera",
    date: "Planned",
    status: "planned",
    color: "from-emerald-500 to-teal-400",
    glow: "rgba(52,211,153,0.3)",
    icon: <Clock size={20} />,
    description: "Neural networks, backpropagation, and intro to TensorFlow/PyTorch.",
    link: "https://www.deeplearning.ai/",
  },
];

const statusBadge = {
  completed: { label: "Completed", classes: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" },
  active:    { label: "In Progress", classes: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 animate-pulse" },
  planned:   { label: "Planned", classes: "bg-white/10 text-muted-foreground border border-white/10" },
};

export function Certifications() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="flip">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Licenses & <span className="text-cyan-400">Certifications</span>
            </h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto" staggerDelay={0.12}>
          {certs.map((cert) => {
            const badge = statusBadge[cert.status as keyof typeof statusBadge];
            return (
              <StaggerItem key={cert.id} direction="zoom">
                <motion.div
                  className="glass-card rounded-2xl p-6 relative overflow-hidden group h-full"
                  whileHover={{ y: -8, boxShadow: `0 24px 60px ${cert.glow}` }}
                  transition={{ type: "spring", stiffness: 250, damping: 18 }}
                >
                  {/* Gradient top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color} rounded-t-2xl`} />

                  {/* Hover shimmer */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${cert.glow}, transparent 70%)` }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4 gap-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${cert.color} bg-opacity-10 text-white shadow-lg`}>
                        {cert.icon}
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badge.classes}`}>
                        {badge.label}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">{cert.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
                    <p className="text-xs text-muted-foreground mb-3">{cert.description}</p>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                      <span className="text-xs text-muted-foreground">{cert.date}</span>
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        View Course <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
