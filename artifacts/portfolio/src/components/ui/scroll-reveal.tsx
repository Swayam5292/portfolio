import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { ReactNode, useRef } from "react";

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
    up: {
      hidden: { opacity: 0, y: 80, filter: "blur(10px)" },
      visible: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
    down: {
      hidden: { opacity: 0, y: -80, filter: "blur(10px)" },
      visible: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
    left: {
      hidden: { opacity: 0, x: 100, rotateY: -15 },
      visible: { opacity: 1, x: 0, rotateY: 0 },
    },
    right: {
      hidden: { opacity: 0, x: -100, rotateY: 15 },
      visible: { opacity: 1, x: 0, rotateY: 0 },
    },
    zoom: {
      hidden: { opacity: 0, scale: 0.6, filter: "blur(20px)" },
      visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
    },
    flip: {
      hidden: { opacity: 0, rotateX: -90, y: 40 },
      visible: { opacity: 1, rotateX: 0, y: 0 },
    },
    rotate: {
      hidden: { opacity: 0, rotate: -15, scale: 0.8 },
      visible: { opacity: 1, rotate: 0, scale: 1 },
    },
    blur: {
      hidden: { opacity: 0, filter: "blur(30px)", scale: 1.05 },
      visible: { opacity: 1, filter: "blur(0px)", scale: 1 },
    },
  };

  const v = variants[direction] ?? variants.up;

  return (
    <div style={{ width }} className={className}>
      <motion.div
        variants={{
          hidden: v.hidden,
          visible: {
            ...v.visible,
            transition: {
              duration: 0.9,
              delay,
              ease: [0.16, 1, 0.3, 1],
            },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-60px" }}
        style={{ perspective: 1000 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Parallax container — wraps a section to apply depth scroll effect */
export function ParallaxSection({ children, speed = 0.3, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rawY = useTransform(scrollYProgress, [0, 1], [-60 * speed * 10, 60 * speed * 10]);
  const y = useSpring(rawY, { stiffness: 60, damping: 20 });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/* Stagger container — wraps multiple children and staggers their reveal */
export function StaggerContainer({ children, className = "", staggerDelay = 0.1 }: { children: ReactNode; className?: string; staggerDelay?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* StaggerItem — must be a direct child of StaggerContainer */
export function StaggerItem({ children, className = "", direction = "up" }: { children: ReactNode; className?: string; direction?: "up" | "left" | "right" | "zoom" }) {
  const dirMap = {
    up: { hidden: { opacity: 0, y: 50, filter: "blur(8px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)" } },
    left: { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
    zoom: { hidden: { opacity: 0, scale: 0.7 }, visible: { opacity: 1, scale: 1 } },
  };

  return (
    <motion.div
      className={className}
      variants={{
        hidden: dirMap[direction].hidden,
        visible: {
          ...dirMap[direction].visible,
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ScrollProgress — floating progress bar at the top of the page */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[9999] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #22d3ee, #3b82f6, #a855f7)",
        boxShadow: "0 0 10px rgba(34,211,238,0.8), 0 0 20px rgba(59,130,246,0.5)",
      }}
    />
  );
}

/* FloatingOrb — decorative background parallax orb */
export function FloatingOrb({ color, size, style }: { color: string; size: number; style?: React.CSSProperties }) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        filter: "blur(80px)",
        y,
        ...style,
      }}
    />
  );
}

/* TextReveal — reveals text word by word */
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
            hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}
