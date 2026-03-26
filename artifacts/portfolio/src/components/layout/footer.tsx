import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 mt-32 py-12 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 blur-sm"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
           <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white text-lg font-bold">
              D
            </span>
          <p className="text-muted-foreground font-medium">
            &copy; {new Date().getFullYear()} DevPortfolio. All rights reserved.
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-cyan-500/50 hover:shadow-[0_0_10px_rgba(34,211,238,0.3)] transition-all">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all">
            <Linkedin size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-sky-500/50 hover:shadow-[0_0_10px_rgba(14,165,233,0.3)] transition-all">
            <Twitter size={18} />
          </a>
          <a href="mailto:hello@example.com" className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-purple-500/50 hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] transition-all">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
