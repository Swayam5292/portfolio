import { ScrollReveal } from "../ui/scroll-reveal";
import { Terminal, BrainCircuit, Code2 } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">About <span className="text-cyan-400">Me</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="right">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative aspect-square rounded-2xl overflow-hidden glass-card p-2">
                <img 
                  src={`${import.meta.env.BASE_URL}images/avatar.png`} 
                  alt="Avatar" 
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Hello! I'm a passionate <span className="text-white font-medium">AI/ML Student and Data Enthusiast</span> dedicated to transforming complex data into actionable intelligence. My journey started with a simple curiosity about how machines learn, which quickly evolved into a deep dive into neural networks and predictive modeling.
              </p>
              <p>
                I specialize in Python, utilizing frameworks like TensorFlow and Scikit-learn to build models that solve real-world problems. Whether it's natural language processing or computer vision, I love the challenge of optimizing algorithms for maximum efficiency.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <BrainCircuit size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Machine Learning</h4>
                    <p className="text-sm mt-1">Building predictive models</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                    <Terminal size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Data Science</h4>
                    <p className="text-sm mt-1">Extracting insights from noise</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Development</h4>
                    <p className="text-sm mt-1">Creating robust backends</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
