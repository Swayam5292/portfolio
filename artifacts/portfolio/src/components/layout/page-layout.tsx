import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { ScrollProgressBar, FloatingOrb } from "../ui/scroll-reveal";
import { motion } from "framer-motion";

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgressBar />

      {/* Global ambient orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <FloatingOrb color="rgba(34,211,238,0.15)" size={600} style={{ top: "5%", left: "-15%" }} />
        <FloatingOrb color="rgba(168,85,247,0.12)" size={500} style={{ top: "50%", right: "-18%" }} />
        <FloatingOrb color="rgba(59,130,246,0.1)" size={400} style={{ bottom: "15%", left: "35%" }} />
      </div>

      <Navbar />

      <motion.main
        className="relative z-10"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>

      <Footer />
    </div>
  );
}
