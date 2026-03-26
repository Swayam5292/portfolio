import { ScrollReveal } from "../ui/scroll-reveal";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const timelineData = [
  {
    id: 1,
    type: "experience",
    title: "Machine Learning Intern",
    organization: "Tech Innovators Inc.",
    date: "Jun 2023 - Aug 2023",
    description: "Developed predictive models for customer churn resulting in a 15% improvement in retention strategies. Collaborated with data engineers to deploy models via REST APIs.",
    icon: <Briefcase size={20} />
  },
  {
    id: 2,
    type: "education",
    title: "B.S. Computer Science",
    organization: "State University",
    date: "2020 - 2024",
    description: "Specialization in Artificial Intelligence and Data Analytics. Core coursework: Deep Learning, Data Structures, Algorithms, Big Data Analytics. GPA: 3.9/4.0",
    icon: <GraduationCap size={20} />
  },
  {
    id: 3,
    type: "achievement",
    title: "1st Place - Global AI Hackathon",
    organization: "AI Builders Community",
    date: "Mar 2023",
    description: "Built an open-source NLP tool for real-time sentiment analysis on social media feeds during crisis events. Selected from over 200 competing teams.",
    icon: <Award size={20} />
  },
  {
    id: 4,
    type: "experience",
    title: "Data Science Researcher",
    organization: "University AI Lab",
    date: "Jan 2022 - Dec 2022",
    description: "Assisted in research involving computer vision algorithms for medical imaging. Co-authored a paper published in the IEEE conference on computer vision.",
    icon: <Briefcase size={20} />
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-black/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Journey & <span className="text-purple-400">Experience</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline central line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-transparent -translate-x-1/2"></div>

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <ScrollReveal key={item.id} direction={index % 2 === 0 ? "right" : "left"} delay={index * 0.1}>
                <div className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                  
                  {/* Timeline dot/icon */}
                  <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-card border-2 border-cyan-400 flex items-center justify-center text-cyan-400 z-10 shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                    {item.icon}
                  </div>

                  {/* Content card */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12"} pt-1`}>
                    <div className="glass-card p-6 rounded-2xl relative group hover:-translate-y-1 transition-transform duration-300">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 rounded-2xl transition-colors"></div>
                      <span className="text-cyan-400 text-sm font-semibold mb-2 block">{item.date}</span>
                      <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                      <h4 className="text-muted-foreground text-sm font-medium mb-4">{item.organization}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
