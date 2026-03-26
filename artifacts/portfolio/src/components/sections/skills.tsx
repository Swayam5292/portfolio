import { StaggerContainer, StaggerItem, ScrollReveal, TextReveal } from "../ui/scroll-reveal";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    color: "from-cyan-400 to-blue-500",
    glow: "rgba(34,211,238,0.2)",
    skills: [
      { name: "Python", level: 80 },
      { name: "C", level: 60 },
      { name: "JavaScript / HTML / CSS", level: 65 },
      { name: "SQL", level: 70 },
    ],
  },
  {
    title: "Data Tools",
    color: "from-blue-400 to-purple-500",
    glow: "rgba(59,130,246,0.2)",
    skills: [
      { name: "Pandas", level: 72 },
      { name: "NumPy", level: 70 },
      { name: "Matplotlib / Seaborn", level: 65 },
      { name: "Scikit-learn", level: 60 },
    ],
  },
  {
    title: "AI / ML Concepts",
    color: "from-purple-400 to-pink-500",
    glow: "rgba(168,85,247,0.2)",
    skills: [
      { name: "Machine Learning Basics", level: 55 },
      { name: "Neural Networks (Fundamentals)", level: 45 },
      { name: "NLP (Beginner)", level: 40 },
      { name: "Data Analysis & EDA", level: 65 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal direction="blur">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              <TextReveal text="Technical Skills" className="text-white" />
              {" "}
            </h2>
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-600 mx-auto rounded-full"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            />
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {skillCategories.map((category) => (
            <StaggerItem key={category.title} direction="zoom">
              <motion.div
                className="glass-card rounded-2xl p-6 h-full relative overflow-hidden group"
                whileHover={{ y: -8, boxShadow: `0 20px 60px ${category.glow}` }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Card hover shimmer */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${category.glow}, transparent 70%)` }}
                  transition={{ duration: 0.4 }}
                />

                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <motion.span
                    className={`w-1.5 h-8 bg-gradient-to-b ${category.color} rounded-full inline-block`}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                  {category.title}
                </h3>

                <div className="space-y-5">
                  {category.skills.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">{skill.name}</span>
                        <motion.span
                          className="text-sm font-bold text-cyan-400"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + idx * 0.1 }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0, opacity: 0 }}
                          whileInView={{ width: `${skill.level}%`, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.3 + idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                          className={`bg-gradient-to-r ${category.color} h-2 rounded-full relative`}
                        >
                          <motion.div
                            className="absolute top-0 right-0 bottom-0 w-8 bg-white/40 blur-md rounded-full"
                            animate={{ opacity: [0.6, 1, 0.6] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
