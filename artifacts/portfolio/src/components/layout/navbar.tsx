import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation, Link } from "wouter";

const navLinks = [
  { name: "Home",         href: "/" },
  { name: "Projects",     href: "/projects" },
  { name: "Tech Stack",   href: "/tech-stack" },
  { name: "Achievements", href: "/achievements" },
];

export function Navbar() {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className={`flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-300 ${scrolled ? "glass" : "bg-transparent"}`}>

          {/* Logo */}
          <Link href="/" className="font-display font-bold text-xl tracking-tight flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white font-bold group-hover:shadow-[0_0_15px_rgba(34,211,238,0.6)] transition-shadow">
              SK
            </span>
            <span className="group-hover:text-cyan-400 transition-colors">
              Swayam<span className="text-muted-foreground">.dev</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${active ? "text-white" : "text-muted-foreground hover:text-white"}`}
                >
                  {link.name}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                    animate={{ width: active ? "100%" : "0%" }}
                    transition={{ duration: 0.25 }}
                  />
                </Link>
              );
            })}

            {/* Hire Me CTA — scrolls to #contact on home, goes to home#contact otherwise */}
            <Link
              href="/#contact"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-600/20 hover:from-cyan-500/30 hover:to-purple-600/30 border border-white/20 text-sm font-medium transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:-translate-y-0.5"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute top-full left-4 right-4 mt-2 p-4 glass rounded-2xl md:hidden flex flex-col space-y-1"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium px-4 py-2.5 rounded-xl transition-colors ${active ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white hover:bg-white/5"}`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/"
              className="mt-2 text-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-white/20 text-white font-medium"
            >
              Hire Me
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
