import { ScrollReveal } from "../ui/scroll-reveal";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: 95 },
      { name: "C / C++", level: 80 },
      { name: "JavaScript / TS", level: 85 },
      { name: "SQL", level: 90 },
    ]
  },
  {
    title: "Data Tools",
    skills: [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 85 },
      { name: "Matplotlib / Seaborn", level: 80 },
      { name: "Scikit-learn", level: 85 },
    ]
  },
  {
    title: "AI / ML Concepts",
    skills: [
      { name: "Neural Networks", level: 85 },
      { name: "Deep Learning (PyTorch/TF)", level: 80 },
      { name: "Natural Language Processing", level: 75 },
      { name: "Computer Vision", level: 70 },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Technical <span className="text-purple-400">Skills</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-600 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <ScrollReveal key={category.title} delay={catIdx * 0.2}>
              <div className="glass-card rounded-2xl p-6 h-full">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                  <span className="w-2 h-8 bg-gradient-to-b from-cyan-400 to-purple-600 rounded-full inline-block"></span>
                  {category.title}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">{skill.name}</span>
                        <span className="text-sm font-bold text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 + (idx * 0.1), ease: "easeOut" }}
                          className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 h-2.5 rounded-full relative"
                        >
                          {/* Glow effect on the bar */}
                          <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/30 blur-md"></div>
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
