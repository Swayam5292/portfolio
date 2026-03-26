import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";

/* ─── Performance notes ───────────────────────────────────────────
   - No filter:blur() — GPU-expensive, causes jank on mobile/mid-range
   - Smaller distances (40px vs 80px) = shorter animation travel = less repaint
   - will-change:transform via framer's style is applied automatically
   - All transitions use the same easing for consistency
   ─────────────────────────────────────────────────────────────── */

const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 0.6;

interface ScrollRevealProps {
  children: ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "zoom" | "flip" | "rotate" | "blur";
  className?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  width = "100%",
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: ScrollRevealProps) {
  const variants: Record<string, { hidden: object; visible: object }> = {
    up:     { hidden: { opacity: 0, y: 40 },          visible: { opacity: 1, y: 0 } },
    down:   { hidden: { opacity: 0, y: -40 },         visible: { opacity: 1, y: 0 } },
    left:   { hidden: { opacity: 0, x: 50 },          visible: { opacity: 1, x: 0 } },
    right:  { hidden: { opacity: 0, x: -50 },         visible: { opacity: 1, x: 0 } },
    zoom:   { hidden: { opacity: 0, scale: 0.85 },    visible: { opacity: 1, scale: 1 } },
    flip:   { hidden: { opacity: 0, rotateX: -60 },   visible: { opacity: 1, rotateX: 0 } },
    rotate: { hidden: { opacity: 0, rotate: -10, scale: 0.9 }, visible: { opacity: 1, rotate: 0, scale: 1 } },
    blur:   { hidden: { opacity: 0, y: 20 },          visible: { opacity: 1, y: 0 } },
  };

  const v = variants[direction] ?? variants.up;

  return (
    <div style={{ width }} className={className}>
      <motion.div
        variants={{
          hidden: v.hidden,
          visible: {
            ...v.visible,
            transition: { duration: DURATION, delay, ease: EASE },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-50px" }}
        style={direction === "flip" ? { perspective: 800 } : undefined}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Parallax — lightweight, uses transform only */
export function ParallaxSection({ children, speed = 0.3, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], [-30 * speed * 10, 30 * speed * 10]);
  const y = useSpring(rawY, { stiffness: 80, damping: 25, mass: 0.5 });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/* Stagger container */
export function StaggerContainer({ children, className = "", staggerDelay = 0.08 }: { children: ReactNode; className?: string; staggerDelay?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay, delayChildren: 0.05 } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* Stagger item — no blur, just opacity + translate */
export function StaggerItem({ children, className = "", direction = "up" }: { children: ReactNode; className?: string; direction?: "up" | "left" | "right" | "zoom" }) {
  const dirMap = {
    up:    { hidden: { opacity: 0, y: 30 },      visible: { opacity: 1, y: 0 } },
    left:  { hidden: { opacity: 0, x: 40 },      visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: -40 },     visible: { opacity: 1, x: 0 } },
    zoom:  { hidden: { opacity: 0, scale: 0.82 }, visible: { opacity: 1, scale: 1 } },
  };

  return (
    <motion.div
      className={className}
      variants={{
        hidden: dirMap[direction].hidden,
        visible: {
          ...dirMap[direction].visible,
          transition: { duration: DURATION, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* Scroll progress bar */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[9999] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #22d3ee, #3b82f6, #a855f7)",
        boxShadow: "0 0 8px rgba(34,211,238,0.7)",
      }}
    />
  );
}

/* Floating orb — decorative bg element */
export function FloatingOrb({ color, size, style }: { color: string; size: number; style?: React.CSSProperties }) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        filter: "blur(60px)",
        y,
        ...style,
      }}
    />
  );
}

/* TextReveal — word-by-word reveal, no blur */
export function TextReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
