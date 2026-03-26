import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "wouter";

const pages = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 mt-20 py-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white font-bold group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-shadow">
                SK
              </span>
              <span className="font-bold text-white group-hover:text-cyan-400 transition-colors">Swayam.dev</span>
            </Link>
            <p className="text-xs text-muted-foreground">AI/ML Student · Builder · Learner</p>
          </div>

          {/* Page links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {pages.map((p) => (
              <Link key={p.name} href={p.href} className="text-sm text-muted-foreground hover:text-white transition-colors">
                {p.name}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <a href="https://github.com/Swayam5292" target="_blank" rel="noreferrer"
               className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-cyan-500/50 hover:shadow-[0_0_10px_rgba(34,211,238,0.3)] transition-all">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/swayam-kerekar-8063a334a/" target="_blank" rel="noreferrer"
               className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all">
              <Linkedin size={18} />
            </a>
            <a href="mailto:hello@example.com"
               className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-purple-500/50 hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Swayam Kerekar. Built with passion for AI & data.
        </div>
      </div>
    </footer>
  );
}
