import { ScrollReveal } from "../ui/scroll-reveal";

export function Certifications() {
  const certs = [
    {
      id: 1,
      name: "AWS Certified Machine Learning",
      issuer: "Amazon Web Services",
      date: "2023",
      image: `${import.meta.env.BASE_URL}images/cert-ml.png`
    },
    {
      id: 2,
      name: "DeepLearning.AI TensorFlow Developer",
      issuer: "Coursera",
      date: "2022",
      image: `${import.meta.env.BASE_URL}images/cert-data.png`
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Licenses & <span className="text-cyan-400">Certifications</span></h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certs.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 0.2}>
              <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer">
                <div className="relative aspect-video overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10"></div>
                  <img 
                    src={cert.image} 
                    alt={cert.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1 block">{cert.date}</span>
                    <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">{cert.name}</h3>
                    <p className="text-muted-foreground text-sm">{cert.issuer}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
